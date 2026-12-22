/* Reflux and regurgitation in infants — NEW (batch N-145, 22 Dec 2026). Related: pyloric-stenosis, cows-milk-allergy, feeding-difficulties-child, breastfeeding, gerd-adult, growth-monitoring, uti-child, cyclical-vomiting. Sources (search summaries): NICE NG1 Gastro-oesophageal reflux disease in children and young people (2015, updated 2019): reassurance (regurgitation resolves in 90% before 1 year); red flags (bile, haematemesis, melaena, projectile, onset &gt; 6 months or persisting &gt; 1 year, faltering growth, dysphagia, Sandifer); do not routinely investigate single symptoms without regurgitation; formula-fed stepped care (feeding history, smaller more frequent feeds, thickened formula, alginate trial 1–2 weeks); no PPI/H2RA for isolated regurgitation; metoclopramide/domperidone/erythromycin specialist only. 4-week acid-suppression trial criteria recalled, marked. Calculator: refluxstep. */
registerPage({
id: "infant-reflux",
title: "Reflux and regurgitation in infants",
subtitle: "Effortless spitting up after feeds is normal in well babies and settles in 90% by age one. Reassure, check the feeding pattern and watch for red flags (bile, blood, projectile vomiting, poor growth). Use stepped care before any medicine; acid-suppressing drugs are not for regurgitation alone.",
age: "Infants (0–12 months)", specs: ["paeds","gi","neo"],
keywords: ["infant reflux","gastro-oesophageal reflux infant","GOR","GORD infant","posseting","regurgitation","spitting up","vomiting baby","thickened feeds","alginate"],
related:["pyloric-stenosis","cows-milk-allergy","feeding-difficulties-child","breastfeeding","gerd-adult","growth-monitoring","uti-child","cyclical-vomiting"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Effortless regurgitation is common in well babies and resolves in <b>90% before 1 year</b>.${r(1)} Do not give PPIs or H2 blockers for regurgitation alone.${r(1)}</p>
<div class="glance">
<div><h4>Normal</h4><p>Happy spitter.</p></div>
<div><h4>Red flags</h4><p>Bile, blood, projectile.</p></div>
<div><h4>Feeds</h4><p>Not overfeeding.</p></div>
<div><h4>Formula</h4><p>Smaller, thicker.</p></div>
<div><h4>Alginate</h4><p>1–2 week trial.</p></div>
<div><h4>No PPI</h4><p>For spit-up alone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most Bhutanese infants are breastfed; support breastfeeding position and attachment rather than switching to formula. Alginate and thickened formulas may be unavailable outside Thimphu ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definitions", html: `
<ul><li><b>GOR</b>: passage of stomach contents into the oesophagus — normal, often several times a day.</li><li><b>GORD</b>: reflux causing troublesome symptoms or complications (oesophagitis, faltering growth, aspiration).</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Short oesophagus, large liquid feeds relative to stomach size, lying flat and transient relaxations of the lower oesophageal sphincter; improves as the baby sits, eats solids and grows.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NICE favours stepped feeding changes, then alginate, and avoids acid suppression for regurgitation alone;${r(1)} ESPGHAN/NASPGHAN similarly advise against PPIs for crying and spit-up, and suggest a 2–4 week milk-free trial when cow's milk allergy is possible ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Effortless spitting up after feeds; baby otherwise well and growing.</li><li>Possible GORD: distress during feeds, feed refusal, faltering growth, chronic cough, hoarseness, recurrent pneumonia.</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Red flag", "Consider"], [["Bile-stained (green) vomit", "Intestinal obstruction, malrotation — urgent surgery"],["Projectile vomiting, 2–8 weeks", "Pyloric stenosis"],["Haematemesis (not swallowed blood), melaena", "Bleeding, oesophagitis"],["Onset after 6 months or persisting after 1 year", "Other cause"],["Fever, unwell", "Infection (UTI, meningitis)"],["Bulging fontanelle, large head, seizures", "Raised intracranial pressure"],["Abdominal distension, blood in stool, diarrhoea", "Obstruction, cow's milk allergy, infection"],["Faltering growth, dysphagia", "GORD or other cause"]])}
<p>From NICE NG1.${r(1)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None for a well, growing baby.</li><li>Urine culture if faltering growth or unwell; pyloric ultrasound if projectile; specialist (pH-impedance, endoscopy) only if diagnosis uncertain or complications.${r(1)}</li></ul>
` },

{ id: "staging", title: "Stepped care tool", html: `
<p>Enter feeding details and features: the tool gives the step (NICE NG1).</p>
<div class="calc" data-calc="refluxstep"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; explain natural course; keep upright after feeds; no sleeping prone (SIDS) — babies sleep on their back.</li><li>Breastfed: assess position and attachment; alginate trial if distress persists.${r(1)}</li><li>Formula-fed: review volume (overfeeding &gt; 150 mL/kg/day), then smaller more frequent feeds, then thickened formula, then stop thickener and try alginate 1–2 weeks.${r(1)}</li><li>Consider 4-week PPI/H2RA trial only with overt regurgitation and unexplained feeding difficulty, distress or faltering growth ${LB.exp("NICE RECALLED")}.</li><li>Consider cow's milk protein allergy (eczema, blood in stool, family atopy).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Alginate (infant sachets) after feed changes;${r(1)} ${dr("omeprazole")} or ${dr("famotidine")} only per criteria above. Avoid ${dr("metoclopramide")}, domperidone and erythromycin unless specialist.${r(1)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm, neurodisability, repaired oesophageal atresia, congenital diaphragmatic hernia: higher risk of GORD — specialist.</li><li>Sandifer syndrome: neck arching/twisting from reflux, can mimic seizures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6-week-old, vomits after every feed, gaining 200 g/week", "Reassure, feeding advice"],["Formula 180 mL/kg/day, frequent large spills", "Reduce to ~150 mL/kg/day in smaller feeds"],["4 weeks old, projectile vomiting, hungry after", "Pyloric stenosis — ultrasound, electrolytes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Oesophagitis, faltering growth, aspiration pneumonia, apnoea (rare), parental anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weigh regularly; review alginate after 1–2 weeks and stop periodically; refer if no improvement after 1 year or red flags.${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Baby who spits up", [F.s("History, growth, examination"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Investigate/refer as per flag")], ["No", F.e("Reassure → feed review → thickened feed (formula) → alginate trial")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["PPI for a happy spitter", "Infections, no benefit", "Reassure"],["Missing bilious vomiting", "Volvulus — bowel loss", "Green vomit = surgical emergency"],["Advising prone sleeping", "SIDS", "Back to sleep"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "By what age does regurgitation resolve in 90%?", "Before 1 year.")}
${qa("Intern/MO", "Formula overfeeding threshold?", "&gt; 150 mL/kg/day.")}
${qa("Specialist", "Role of PPIs for isolated regurgitation?", "Not recommended (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG1. Gastro-oesophageal reflux disease in children and young people: diagnosis and management (2015, updated 2019) (via search summary). <a href="https://www.nice.org.uk/guidance/ng1/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NICE NG1", "<span class='warn'>Search summary</span>", "Steps, red flags"],["PPI trial criteria", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "refluxstep"]], "qc")}
` }
]
});
