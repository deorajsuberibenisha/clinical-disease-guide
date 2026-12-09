/* Lead poisoning. NEW disease (batch N-93, 9 Dec 2026). Related: poisoning-child, anaemia-adult, devdelay-child, neuropathy-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: no lead chelator (succimer, edetate calcium disodium, dimercaprol) found.
   Merck Manual Professional, Lead poisoning (read directly 9 Dec 2026: no blood lead level is known to be safe; CDC reference/action level
   3.5 µg/dL in children; sources — lead paint dust and chips, contaminated soil, glazed ceramics, traditional medicines and cosmetics,
   occupational exposure, retained bullets; children absorb more; symptoms — abdominal colic, constipation, fatigue, irritability,
   cognitive deficits, peripheral neuropathy (wrist/foot drop); symptoms often > 50 µg/dL; encephalopathy (vomiting, ataxia, seizures, coma)
   likely > 100 µg/dL in children; tests — whole-blood lead, CBC (normocytic or microcytic anaemia, basophilic stippling), abdominal X-ray
   for radiopaque flakes, long-bone 'lead lines' in children; treatment — remove source; whole-bowel irrigation if lead seen in gut;
   chelation supervised by an expert — adults with symptoms and level > 70 µg/dL, children with encephalopathy or level > 45 µg/dL;
   children > 70 µg/dL and anyone with neurological symptoms hospitalised; encephalopathy: dimercaprol 75 mg/m² (or 4 mg/kg) IM 4-hourly
   plus edetate calcium disodium 1000–1500 mg/m²/day IV, dimercaprol first; no encephalopathy: succimer 10 mg/kg orally 8-hourly × 5 days
   then 12-hourly × 14 days).
   WHO fact sheet, Lead poisoning (read directly: no level of exposure known to be without harmful effects; young children particularly
   vulnerable, absorb 4–5 times as much as adults; hand-to-mouth activity and pica; sources include lead paint, recycling of lead-acid
   batteries, mining, smelting, contaminated cosmetics, traditional medicines, ceramic glazes; reduced intelligence, anaemia, hypertension,
   renal impairment; malnourished children (low calcium, iron) absorb more; in pregnancy — bone lead reaches fetus; reduced fetal growth,
   preterm birth). */
registerPage({
id: "lead-poisoning",
title: "Lead Poisoning",
subtitle: "Lead is a metal poison that builds up quietly in the body. Children are hit hardest — it lowers intelligence and harms behaviour, often with no warning symptoms. Higher levels cause stomach cramps, constipation, anaemia, weakness of the hands and feet, and, in the worst cases, seizures and coma. Common sources are old paint, battery recycling, glazed pottery and some traditional medicines and cosmetics. Finding and removing the source matters most.",
age: "Children most vulnerable; workers exposed to lead", specs: ["medicine", "paeds", "emerg", "ph"],
keywords: ["lead poisoning", "plumbism", "blood lead level", "basophilic stippling", "lead lines", "succimer", "chelation", "lead colic", "pica lead", "battery recycling lead", "traditional medicine lead", "wrist drop"],
related: ["poisoning-child", "anaemia-adult", "devdelay-child", "neuropathy-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">No blood lead level is safe (Merck; WHO).${r(1)}${r(2)} A child with anaemia, abdominal pain, constipation, developmental delay or pica — or a worker with colic, anaemia and wrist drop — needs a whole-blood lead level. Remove the source first. Chelation is for children above 45 µg/dL or with encephalopathy, and adults above 70 µg/dL with symptoms, under a toxicologist (Merck).</p>
<div class="glance">
<div><h4>Safe level</h4><p>None known.</p></div>
<div><h4>Child action</h4><p>≥ 3.5 µg/dL.</p></div>
<div><h4>Symptoms</h4><p>Often &gt; 50 µg/dL.</p></div>
<div><h4>Encephalopathy</h4><p>Likely &gt; 100 µg/dL.</p></div>
<div><h4>Clue</h4><p>Basophilic stippling.</p></div>
<div><h4>First step</h4><p>Remove the source.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and no lead chelator was found on the NEML 2025 — chelation needs referral and specialist sourcing. Ask about the sources WHO lists: battery recycling and mining, glazed ceramics, traditional medicines and cosmetics, and old paint.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Source", "Reference"], [
["Lead paint dust and chips, contaminated soil", "Merck; WHO"],
["Recycling lead-acid batteries, mining", "WHO"],
["Glazed ceramics", "Merck; WHO"],
["Traditional medicines and cosmetics", "Merck; WHO"],
["Occupational exposure; retained bullets", "Merck"]])}
<p>Young children absorb 4–5 times as much lead as adults and put objects in their mouths (WHO).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Lead", [F.s("Ingested or inhaled lead"), F.a, F.e("Stored in blood, soft tissue, bone"), F.a, F.b([["Brain, nerves", F.e("Lower IQ, encephalopathy, neuropathy")], ["Blood", F.e("Anaemia, basophilic stippling")], ["Kidney, BP", F.e("Kidney damage, hypertension (WHO)")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and WHO agree that no level is safe. Action thresholds (3.5 µg/dL in children) are from the US CDC as quoted by Merck; other countries may use different levels.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Often none in children — found on screening", "Merck"],
["Abdominal colic, constipation", "Merck"],
["Tiredness, irritability, learning and behaviour problems", "Merck; WHO"],
["Anaemia", "Merck; WHO"],
["Wrist or foot drop (motor neuropathy)", "Merck"],
["Vomiting, ataxia, seizures, coma (encephalopathy)", "Merck"],
["Pregnancy: reduced fetal growth, preterm birth", "WHO"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Iron-deficiency anaemia", "Can coexist; increases lead absorption (WHO)"],
["Acute abdomen, porphyria", "Blood lead level"],
["Developmental delay of other cause", "See devdelay-child"],
["Encephalitis, meningitis", "Fever, CSF; lead level if exposure"],
["Other neuropathy", "See neuropathy-adult"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["Whole-blood lead level (venous)", "Diagnosis and grading"],
["FBC and blood film", "Anaemia, basophilic stippling"],
["Iron studies", "Iron deficiency increases absorption (WHO)"],
["Abdominal X-ray", "Radiopaque lead flakes in gut"],
["Long-bone X-ray (children)", "'Lead lines' at metaphyses"],
["Kidney function", "Kidney damage (WHO)"]])}
` },

{ id: "staging", title: "Blood lead action helper", html: `
<p>Enter the blood lead level; the tool gives the Merck action step.</p>
<div class="calc" data-calc="leadplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Remove the source</b> — the most important step (Merck; WHO).${r(1)}</li>
<li><b>Gut lead on X-ray</b>: whole-bowel irrigation (Merck).</li>
<li><b>Admit</b> children &gt; 70 µg/dL and anyone with neurological symptoms (Merck).</li>
<li><b>Chelation</b> (expert-supervised): children with encephalopathy or &gt; 45 µg/dL; adults with symptoms and &gt; 70 µg/dL (Merck).</li>
<li><b>Encephalopathy</b>: dimercaprol 75 mg/m² (or 4 mg/kg) IM 4-hourly, first dose before edetate calcium disodium 1000–1500 mg/m²/day IV infusion (Merck).</li>
<li><b>No encephalopathy</b>: succimer 10 mg/kg orally 8-hourly for 5 days, then 12-hourly for 14 days (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source"], [
["Succimer (DMSA)", "10 mg/kg orally 8-hourly × 5 d, then 12-hourly × 14 d", "Merck (1 source)"],
["Edetate calcium disodium (CaNa₂EDTA)", "1000–1500 mg/m²/day IV infusion (with dimercaprol in encephalopathy)", "Merck (1 source)"],
["Dimercaprol (BAL)", "75 mg/m² (or 4 mg/kg) IM 4-hourly in encephalopathy", "Merck (1 source)"]])}
<p class="small">None found on Bhutan NEML 2025. Toxicologist supervision.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Young children", "Absorb 4–5× more; hand-to-mouth, pica (WHO)"],
["Pregnancy", "Bone lead reaches the fetus; reduced growth, preterm birth (WHO)"],
["Malnourished children", "Absorb more lead if low in calcium or iron (WHO)"],
["Workers (batteries, mining)", "Occupational source (WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Toddler with pica, anaemia, stippled red cells", "Blood lead level; find the source"],
["Child, blood lead 52 µg/dL, well", "Chelation (succimer) per Merck; remove source"],
["Battery recycler with colic and wrist drop", "Blood lead; remove from exposure; chelate if &gt; 70 with symptoms"],
["Child with vomiting, ataxia, seizure; lead flakes on X-ray", "ICU, chelation with dimercaprol + CaNa₂EDTA, bowel irrigation"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Permanent lower IQ, behaviour problems", "WHO"],
["Encephalopathy, death", "Merck"],
["Anaemia", "Merck; WHO"],
["Hypertension, kidney damage", "WHO"],
["Peripheral neuropathy", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>After a chelation course, a washout period, then reassess the need for more; a large body burden may need repeated courses over years (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Basophilic stippling of red cells", src: "images/basophilic-stippling.jpg", mod: "Peripheral blood smear, light microscopy", ctx: "Red cell inclusions", loc: "Blood film", find: "Some red cells contain fine blue-purple dots scattered through the cytoplasm", interp: "Basophilic stippling — a blood-film clue to lead poisoning (Merck)", by: "Prof. Erhabor Osaro (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Basophilic_stippling_2.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected lead exposure", [F.s("Venous blood lead + FBC"), F.a, F.d("Encephalopathy?"), F.a, F.b([["Yes", F.e("ICU: dimercaprol + CaNa₂EDTA")], ["No", F.d("Child &gt; 45 / adult &gt; 70 + symptoms?")]]), F.a, F.b([["Yes", F.e("Succimer; remove source")], ["No", F.ok("Remove source; retest")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Chelating without removing the source", "Re-exposure", "Find the source first (Merck)"],
["Calling anaemia 'just iron deficiency'", "Missed lead", "Look for stippling; ask about pica"],
["Thinking low levels are safe", "IQ loss", "No safe level (WHO)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Blood-film clue?", "Basophilic stippling (Merck).")}
${qa("Intern/MO", "Child level needing chelation?", "&gt; 45 µg/dL or encephalopathy (Merck).")}
${qa("Specialist", "Which chelator is given first in encephalopathy?", "Dimercaprol, before CaNa₂EDTA (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Lead poisoning. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/lead-poisoning" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">World Health Organization. Lead poisoning (fact sheet). <a href="https://www.who.int/news-room/fact-sheets/detail/lead-poisoning-and-health" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; no chelator on NEML"],
["Merck + WHO", "<span class='pass'>Read directly</span>", ""],
["Chelation doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "leadplan"]], "qc")}` }
]
});
