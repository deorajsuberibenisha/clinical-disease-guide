/* Adenoid hypertrophy, snoring and obstructive sleep apnoea in children. NEW page (batch N-20, 4 Dec 2026, session local_93502731).
   Sources read directly 4 Dec 2026: Merck Manual Professional, Adenoid Hypertrophy (last updated Jun 2026: largest at 2–6 y; mouth breathing, hyponasal voice,
   snoring, halitosis, recurrent AOM, conductive hearing loss, adenoid facies; flexible nasopharyngoscopy standard, lateral neck X-ray if endoscopy not tolerated;
   polysomnography for OSA; DDx allergic rhinitis, polyps, sinusitis, nasal FB, juvenile nasopharyngeal angiofibroma in adolescent males; treatment nasal saline,
   intranasal glucocorticoids, antibiotics, adenoidectomy for significant obstruction or recurrent rhinosinusitis/AOM/effusion).
   Merck, OSA in Children (last updated Sept 2026: prevalence ~2%, peak 2–6 y; risk factors obesity, adenotonsillar hypertrophy (commonest), allergic rhinitis,
   craniofacial, sedatives/opioids, Down syndrome, neuromuscular; snoring, restless sleep, sweating, observed apnoea, enuresis, mouth breathing, morning headache,
   poor concentration, hyperactivity; complications learning/behaviour, growth, cor pulmonale, pulmonary hypertension; screen all children for snoring;
   polysomnography AHI >1/h abnormal; severity <1 normal, 1–5 mild, >5–10 moderate, >10 severe; watchful waiting up to 6 months in mild healthy children;
   adenotonsillectomy usually effective; adenoidectomy alone often ineffective; perioperative airway risk; CPAP if not surgical or persistent; weight loss;
   nocturnal oxygen as a bridge; intensive allergic rhinitis treatment; systemic steroids/antibiotics not usually indicated).
   Bhutan: STG 2024 has no section; NEML fluticasone furoate nasal spray 27.5 mcg. Polysomnography availability in Bhutan = LB.loc. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "adenoid-snoring-child",
title: "Adenoids, Snoring and Sleep Apnoea — Children",
subtitle: "A child who snores every night, breathes through the mouth and fidgets at school may have obstructive sleep apnoea: ask about snoring at every visit, treat the nose, and refer for adenotonsillectomy when sleep is disturbed",
age: "Children (peak 2–6 years)", specs: ["ent", "paeds", "resp"],
keywords: ["adenoid hypertrophy", "enlarged adenoids", "snoring child", "obstructive sleep apnoea children", "OSA child", "mouth breathing", "adenoid facies", "adenotonsillectomy", "adenoidectomy", "polysomnography", "AHI", "glue ear", "hyponasal voice"],
related: ["otitis-child", "osa-adult", "peritonsillar-abscess", "ent-foreignbody", "obesity-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adenoids are largest between 2 and 6 years, the same ages when children's sleep apnoea peaks. Sleepy children are uncommon. Behaviour, learning and growth problems are the usual clues ${r(1, 2)}.</p>
<div class="glance">
<div><h4>Ask</h4><p>Snoring most nights, pauses, gasping, restless sleep, sweating, bed-wetting, mouth breathing ${r(2)}.</p></div>
<div><h4>Look</h4><p>Mouth breathing, hyponasal voice, big tonsils, poor growth, glue ear ${r(1)}.</p></div>
<div><h4>Treat the nose</h4><p>Saline rinses, intranasal steroid for allergic rhinitis ${r(1, 2)}.</p></div>
<div><h4>Refer</h4><p>Adenotonsillectomy is usually effective for OSA in otherwise healthy children ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no section on adenoids or children's sleep apnoea. Polysomnography is rarely available, so ENT surgeons often decide on clinical history, examination and a lateral neck X-ray. Fluticasone furoate nasal spray 27.5 mcg is on the NEML 2025. ${LB.loc()}</p>`)}
<div class="calc" data-calc="snorecheck"></div>
` },
{ id: "overview", title: "The problem in brief", html: `${tbl(["Feature", "Detail"], [["Adenoids", "Lymphoid tissue at the back of the nose; largest at 2–6 years " + r(1)], ["Child OSA", "About 2% of children; peak 2–6 years; under-diagnosed " + r(2)], ["Main causes", "Adenotonsillar enlargement (commonest, younger children); obesity (older children) " + r(2)], ["Other risks", "Allergic rhinitis, nasal polyps, craniofacial anomalies, Down syndrome, neuromuscular disease, sedatives " + r(2)]])}` },
{ id: "patho", title: "How it causes harm", html: `${F.chart("Large adenoids ± tonsils", [F.s("Narrow airway during sleep"), F.a, F.d("Partial or complete obstruction"), F.a, F.b([["Night", F.e("Hypoxia, high CO2, broken sleep")], ["Ears/sinus", F.e("Blocked Eustachian tube → glue ear; sinusitis")]]), F.a, F.e("Day: behaviour, learning, growth; rarely cor pulmonale")])}<p>All from Merck ${r(1, 2)}.</p>` },
{ id: "conflicts", title: "Points of practice", html: `${tbl(["Topic", "Merck", "Bhutan practice"], [["Diagnosis of OSA", "Polysomnography (AHI >1/h abnormal)", "Often clinical + lateral neck X-ray; oximetry if available " + LB.loc()], ["Mild OSA, healthy child", "Watchful waiting up to 6 months is reasonable", "Same, with nasal treatment and review"], ["Surgery", "Adenotonsillectomy; adenoidectomy alone often ineffective for OSA", "Refer to ENT"]])}` },
{ id: "presentation", title: "Clinical features", html: `<ul><li>Night: snoring (not always reported), restless sleep, sweating, observed pauses, enuresis ${r(2)}.</li><li>Day: mouth breathing, nasal obstruction, morning headache, poor concentration, hyperactivity; sleepiness is less common than in adults ${r(2)}.</li><li>Adenoids: hyponasal voice, halitosis, recurrent otitis media, conductive hearing loss; long face, high-arched palate, crowded teeth (adenoid facies) ${r(1)}.</li></ul>
<h3>The typical patient</h3><p>A 4-year-old boy in Paro snores loudly every night and his mother has seen him stop breathing. He breathes through his mouth, talks "through his nose" and has had three ear infections this year. His tonsils almost touch. Treat his rhinitis, check his hearing and growth, and refer to ENT for adenotonsillectomy ${r(1, 2)}.</p>` },
{ id: "ddx", title: "Differential diagnosis", html: `${tbl(["Condition", "Clue"], [["Allergic rhinitis", "Itch, sneezing, seasonal " + r(1)], ["Nasal polyps", "Consider cystic fibrosis in a child " + LB.exp()], ["Nasal foreign body", "One-sided, smelly discharge — " + P("ent-foreignbody", "foreign body")], ["Juvenile nasopharyngeal angiofibroma", "Adolescent boy, nosebleeds — imaging " + r(1)], ["Velopharyngeal insufficiency", "Hypernasal (not hyponasal) speech " + r(1)]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Flexible nasopharyngoscopy (standard) ${r(1)}.</li><li>Lateral neck X-ray if endoscopy is not tolerated ${r(1)}.</li><li>Polysomnography with oximetry and end-tidal CO2 where available ${r(2)}.</li><li>Hearing test and tympanometry with recurrent ear problems ${r(1)}.</li><li>ECG/echo if pulmonary hypertension is suspected ${r(2)}.</li></ul>` },
{ id: "staging", title: "OSA severity (polysomnography, under 18 years)", html: `${tbl(["Apnoea–hypopnoea index (AHI)", "Severity"], [["Under 1 per hour", "Normal"], ["1 to 5", "Mild"], ["Over 5 to 10", "Moderate"], ["Over 10", "Severe"]])}<p>Symptoms, age, low oxygen and high CO2 also guide decisions ${r(2)}.</p>` },
{ id: "manage", title: "Management", html: `<ol><li><b>Nose first</b>: saline rinses; intranasal steroid (<a href="#/fdb/fluticasone-furoate">fluticasone furoate</a>) for allergic rhinitis ${r(1, 2)}.</li><li><b>Watchful waiting</b> up to 6 months for mild OSA in a healthy child without daytime problems ${r(2)}.</li><li><b>Adenotonsillectomy</b> for OSA with enlarged tonsils/adenoids; adenoidectomy alone for obstruction, recurrent rhinosinusitis, otitis media or effusion ${r(1, 2)}.</li><li>Children with OSA have more airway problems after surgery — monitor closely ${r(2)}.</li><li><b>CPAP</b> if surgery is not possible or OSA persists; weight loss in obesity; night oxygen as a bridge ${r(2)}.</li><li>Systemic steroids and antibiotics are not usually indicated for OSA ${r(2)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li><a href="#/fdb/fluticasone-furoate">Fluticasone furoate</a> nasal spray (NEML).</li><li>Avoid sedatives and opioids in children with OSA ${r(2)}.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li><b>Down syndrome, cerebral palsy, craniofacial anomalies</b>: high risk — specialist care ${r(2)}.</li><li><b>Obese adolescents</b>: obesity is the dominant cause after adenoids shrink (before about 8 years) ${r(2)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["3-year-old snores only with colds", "Primary snoring with infections; reassure, treat colds, review"], ["6-year-old: snoring nightly, pauses, poor school report", "Probable OSA — ENT referral for adenotonsillectomy"], ["Recurrent glue ear with mouth breathing", "Adenoids likely; hearing test; ENT"], ["Child with OSA due for surgery", "Tell anaesthetist; close post-operative monitoring"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Learning and behaviour problems, poor growth ${r(2)}.</li><li>Cor pulmonale, pulmonary hypertension ${r(2)}.</li><li>Conductive hearing loss from glue ear ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Ask about snoring at every child visit ${r(2)}.</li><li>After surgery, recheck symptoms; persistent OSA → specialist ${r(2)}.</li></ul>` },
{ id: "images", title: "Images", html: `` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Child who snores", [F.d("Pauses, gasping, restless sleep or daytime behaviour/learning/growth problems?"), F.a, F.b([["No", F.ok("Primary snoring: treat nose, review")], ["Yes", F.e("Probable OSA")]]), F.a, F.s("Nasal treatment + ENT referral; polysomnography if available"), F.a, F.s("Adenotonsillectomy; CPAP/weight loss if not suitable")])}` },
{ id: "pearls", title: "Pearls", html: `${tbl(["Mistake", "Better"], [["Waiting for daytime sleepiness", "Children show hyperactivity instead"], ["Adenoidectomy alone for OSA", "Usually adenotonsillectomy"], ["Antibiotics for snoring", "Not indicated"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Peak age of child OSA?", "2–6 years.")}${qa("Intern/MO", "Commonest cause?", "Adenotonsillar hypertrophy.")}${qa("Specialist", "AHI for severe child OSA?", "Over 10 per hour.")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Adenoid Hypertrophy, last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/adenoid-hypertrophy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Obstructive Sleep Apnea (OSA) in Children, last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/sleep-apnea/obstructive-sleep-apnea-osa-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result", "Note"], [["Diagnosis and treatment", "<span class='pass'>Checked</span>", "Merck Jun and Sept 2026"], ["Bhutan", "Not in STG", "NEML nasal steroid checked"], ["Image", "None", "No licensed image chosen"]], "qc")}` }
]
});
})();
