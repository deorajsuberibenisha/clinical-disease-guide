/* Button battery ingestion — NEW (batch N-390, 22 Dec 2026). Related: swallowed-foreign-body, ent-foreignbody, poisoning-child, caustic-ingestion, oesophageal-perforation, foreign-body-aspiration, stridor-approach-child, chest-pain-child, epistaxis-child, oesophageal-atresia-child. Sources (search summaries): National Capital Poison Center battery ingestion guideline 2021 (honey/sucralfate rules, no delay); ESPGHAN position paper on foreign body ingestion (removal < 2 hours; honey/sucralfate ≤ 12 h); hospital protocols (Children's Minnesota, VUMC, CHOA — 10 mL every 10 minutes, dose caps); PMC10158409 "Time is money". Mechanism, X-ray signs, symptoms, complications, gastric battery management, prevention recalled, marked. Calculator: bbattcalc. */
registerPage({
id: "button-battery-ingestion",
title: "Button battery ingestion",
subtitle: "National Capital Poison Center guideline and ESPGHAN position paper (via search summary): oesophageal button battery is an emergency — remove promptly, preferably within 2 hours of ingestion; honey (children 12 months or older) or sucralfate 10 mL every 10 minutes can be given within 12 hours of ingestion while awaiting removal but must not delay it (honey up to 6 doses, sucralfate up to 3 in one protocol; caps vary); do not give either if possibly in oesophagus over 12 hours; recent food or honey must not delay endoscopy; US National Battery Ingestion Hotline. Recalled: lithium 20 mm coin cells (CR2032) most dangerous — current through mucosa forms hydroxide, liquefactive necrosis within 2 hours; children under 6, often unwitnessed; symptoms may be absent or nonspecific — drooling, food refusal, vomiting, cough, stridor, chest pain, haematemesis; X-ray neck to anus: halo/double-ring sign on AP view, step-off on lateral distinguishes from coin; after removal — check for perforation, oesophageal-aortic fistula (sentinel bleed, delayed weeks), tracheo-oesophageal fistula, stricture, vocal cord palsy; stomach batteries — in children under 5 with 20 mm or larger, endoscopy considered/repeat X-ray; beyond stomach usually pass; nose and ear batteries also urgent; prevention — secure battery compartments.",
age: "Children (mostly under 6 years); also older adults with hearing aids or confusion", specs: ["paeds","emerg","gi","ent"],
keywords: ["button battery","swallowed battery","coin cell battery","lithium battery ingestion","battery in throat","halo sign x-ray","disc battery","child swallowed battery","battery in nose","honey battery"],
related: ["swallowed-foreign-body","ent-foreignbody","poisoning-child","caustic-ingestion","oesophageal-perforation","foreign-body-aspiration","stridor-approach-child","chest-pain-child","epistaxis-child","oesophageal-atresia-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who may have swallowed a button battery needs an X-ray from neck to bottom straight away — a battery stuck in the oesophagus burns through tissue within 2 hours; if it is in the oesophagus, arrange immediate endoscopic removal (target within 2 hours), and while waiting give honey (children 12 months or older) or sucralfate 10 mL every 10 minutes if within 12 hours of swallowing; after removal, watch for perforation, fistula and late catastrophic bleeding.${r(1,2)}</p>
<div class="glance">
<div><h4>X-ray</h4><p>Neck to anus now.</p></div>
<div><h4>Sign</h4><p>Halo/double ring.</p></div>
<div><h4>Oesophagus</h4><p>Remove &lt; 2 h.</p></div>
<div><h4>Bridge</h4><p>Honey 10 mL q10 min.</p></div>
<div><h4>Not if</h4><p>&gt; 12 h.</p></div>
<div><h4>Later</h4><p>Watch for bleed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, button batteries from remote controls, toys, watches and festival lights are common at home; a child with suspected ingestion should go to the nearest hospital with X-ray at once; give honey on the way if over 1 year and within 12 hours; endoscopic removal is available at JDWNRH and some regional referral hospitals — call ahead and transfer immediately if the battery is in the oesophagus ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Severe injuries have risen with lithium coin cells; most serious cases are under 6 years and many swallows are not witnessed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A battery lodged against moist mucosa completes a circuit; hydroxide forms at the negative pole, causing liquefactive necrosis within 2 hours that can spread to the trachea, aorta or recurrent laryngeal nerves; 20 mm lithium cells (3 V) are most dangerous; even "dead" batteries can injure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Honey and sucralfate dose caps differ between protocols (honey up to 6 doses, sucralfate 3 doses in some; 3 doses of either in others).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often no symptoms at first.</li><li>Drooling, refusal to eat, vomiting, cough, wheeze or stridor, chest or neck pain, fever.</li><li>Haematemesis or melaena — may be a sentinel bleed of aorto-oesophageal fistula.</li><li>Nasal battery: unilateral discharge, bleeding; ear battery: pain, discharge.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Coin", "No halo; flat edge on lateral"],["Magnet ingestion", "Multiple magnets can perforate bowel"],["Caustic ingestion", "Oral burns, history of liquid"],["Foreign body aspiration", "Choking, unilateral wheeze"],["Croup/infection", "Fever, no ingestion history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urgent X-ray neck, chest and abdomen (AP and lateral): double ring/halo on AP, step-off on lateral.</li><li>After removal: CT or contrast study if perforation or fistula suspected; CT angiography for any bleeding.</li><li>Blood count, group and save in oesophageal impaction.</li></ul>
` },

{ id: "staging", title: "Button battery tool", html: `
<p>Enter age and timing: the tool gives honey/sucralfate eligibility and next steps.</p>
<div class="calc" data-calc="bbattcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oesophagus: emergency endoscopic removal (target within 2 hours of ingestion); do not wait for fasting.${r(1,2)}</li><li>While waiting, if swallowed within 12 hours: honey 10 mL every 10 minutes (12 months or older) or sucralfate 10 mL (1 g) every 10 minutes; stop if perforation suspected.</li><li>After removal: inspect injury; nil by mouth or feeds per surgeon; consider acetic acid irrigation of the site (specialist); admit if significant injury; ${dr("omeprazole")} for mucosal injury.</li><li>Stomach or beyond, asymptomatic: in children under 5 with 20 mm or larger cells, endoscopic removal or repeat X-ray within 48 hours per protocol; otherwise allow passage with X-ray if not passed in 10–14 days.</li><li>Nose or ear: remove urgently (same hour); do not irrigate the ear.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not induce vomiting; no laxatives as a substitute for removal; antibiotics if perforation or mediastinitis; analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants under 12 months: no honey (botulism) — sucralfate only.</li><li>Older adults with hearing-aid batteries: may present with dysphagia or bleeding.</li><li>Unwitnessed ingestion with unexplained stridor or feeding refusal: X-ray.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Battery in oesophagus, no endoscopy here", "Honey/sucralfate if eligible, immediate transfer with escort, call receiving team"],["Haematemesis days after removal", "Suspect aorto-oesophageal fistula — resuscitate, CT angiography, cardiothoracic surgery"],["Swallowed 20 hours ago, battery in oesophagus", "No honey; urgent removal; high suspicion of deep injury"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Oesophageal perforation, tracheo-oesophageal fistula, aorto-oesophageal fistula with fatal bleeding (can be delayed weeks), mediastinitis, stricture, vocal cord paralysis, spondylodiscitis; nasal septal perforation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Depending on injury: repeat imaging or endoscopy, oesophageal stricture surveillance, and safety advice (secure battery compartments, store batteries out of reach).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Possible button battery ingestion", [F.s("Immediate X-ray neck to anus"), F.a, F.d("Battery in oesophagus?"), F.b([["Yes", F.e("Honey/sucralfate if ≤ 12 h; remove within 2 h")], ["No", F.e("Stomach/bowel protocol, repeat X-ray")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it a coin on X-ray", "Delayed removal, perforation", "Look for halo and step-off"],["Waiting for fasting before endoscopy", "Ongoing burn", "Remove at once"],["Discharging after removal without warning", "Missed late fistula bleed", "Explain red flags, follow-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "X-ray sign of a button battery?", "Double ring or halo on AP view.")}
${qa("Intern/MO", "Honey dose while awaiting removal?", "10 mL every 10 minutes if ≥ 12 months and ≤ 12 hours since ingestion.")}
${qa("Specialist", "Target time to remove oesophageal battery?", "Within 2 hours of ingestion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Capital Poison Center. Button battery ingestion triage and treatment guideline (via search summary). <a href="https://www.poison.org/battery/guideline" target="_blank" rel="noopener">Poison.org</a></li>
<li id="ref-2">ESPGHAN position paper: diagnosis and management of ingested foreign bodies (via search summary). <a href="https://www.espghan.org/dam/jcr:c0ce1a8e-f92e-42a6-9b8a-19863e52aef7/Diagnosis" target="_blank" rel="noopener">ESPGHAN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Removal timing, honey/sucralfate rules", "<span class='warn'>Search summary</span>", "Poison Center/ESPGHAN"],["Mechanism, X-ray, complications, gastric rule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bbattcalc"]], "qc")}
` }
]
});
