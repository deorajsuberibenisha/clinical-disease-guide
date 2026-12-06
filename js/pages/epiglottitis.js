/* Epiglottitis (supraglottitis) — airway emergency in unvaccinated children and adults; drooling without barking cough; do not
   examine the throat; secure airway in theatre; IV ceftriaxone; Hib prevention.
   NEW page (batch N-73, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   - Merck Manual Professional — Epiglottitis (Cheng; Full Review Jun 2026, updated Nov 2026): rapidly progressive bacterial infection
     of epiglottis and surrounding tissues → sudden obstruction and death; once mainly children with H. influenzae type b, almost
     eliminated by Hib vaccine; now more frequent in adults with comorbidities; organisms — S. pneumoniae, S. aureus, nontypeable
     H. influenzae, H. parainfluenzae, β-haemolytic streptococci, Moraxella, Klebsiella; Hib still in adults/unvaccinated; non-infective
     — caustic/thermal injury, autoimmune; children — abrupt sore throat, odynophagia, dysphagia, often no visible pharyngitis; fatal
     asphyxia within hours; drooling without barking cough highly specific and sensitive; toxic, febrile, anxious; stridor, tripod
     position (relinquishing it may herald failure); retractions; adults similar but peak > 24 h, obstruction less common; severe throat
     pain with normal pharynx → suspect; hospitalise; table vs croup — onset fulminant vs gradual, age 2–8 y (unvaccinated) and adults vs
     6–36 months, barking cough uncommon vs characteristic, cherry-red oedematous epiglottis, thumb sign vs steeple sign; diagnosis by
     direct (flexible) laryngoscopy — in children only in theatre with airway expertise; X-rays not accurate, never delay or send
     stridulous child to X-ray; cultures from epiglottis and blood; treatment — airway first; predictors of intervention: stridor,
     distress, drooling, epiglottic abscess; children: secure airway immediately in theatre, ETT 24–48 h stable (usually < 60 h) or
     tracheotomy; bag-mask ventilation if arrest; institutional protocol (ICU, ENT, anaesthesia, paediatrics); adults — fibreoptic
     intubation if severe, else ICU observation with intubation and cricothyrotomy/tracheostomy tray; IV third-generation cephalosporin
     e.g. ceftriaxone 50–75 mg/kg once daily (max 2 g), narrow to cultures; humidified oxygen, upright, avoid agitation; Hib vaccine.
   - Bhutan IMNCI 2024 (Module 3, stridor differential): epiglottitis — soft stridor, septic child, little or no cough, drooling,
     inability to drink; other causes croup, retropharyngeal abscess, foreign body, diphtheria (no pentavalent/DTP), laryngomalacia,
     anaphylaxis, burns; Module 1: croup and epiglottitis cause upper airway obstruction. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "epiglottitis",
title: "Epiglottitis (Supraglottitis)",
subtitle: "A toxic, drooling child sitting forward with soft stridor and no barking cough — do not look in the throat, do not lie them down or send them to X-ray; call the most skilled airway team, secure the airway in theatre, then IV ceftriaxone",
age: "Children (unvaccinated, 2–8 years) and adults", specs: ["ent", "paeds", "picu", "emerg", "id"],
keywords: ["epiglottitis", "supraglottitis", "drooling stridor", "tripod position", "thumb sign", "cherry red epiglottis", "Haemophilus influenzae type b", "Hib", "upper airway obstruction child", "stridor no cough", "severe sore throat normal pharynx", "ceftriaxone epiglottitis"],
related: ["croup-child", "deep-neck-infection", "peritonsillar-abscess", "diphtheria", "tonsillopharyngitis", "ent-foreignbody", "anaphylaxis-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Recognise</h4><p>Abrupt high fever, severe sore throat, drooling, cannot swallow, muffled voice, soft stridor, tripod posture, little or no cough ${r(1)} ${r(2)}.</p></div>
<div><h4>Do not</h4><p>Examine the throat, force lying down, cannulate an upset child, or send to X-ray ${r(1)}.</p></div>
<div><h4>Do</h4><p>Keep calm and upright on parent's lap, humidified O₂, call senior anaesthesia + ENT; intubate in theatre ${r(1)}.</p></div>
<div><h4>Then</h4><p>Cultures, ${dr("ceftriaxone")} 50–75 mg/kg IV daily (max 2 g); ICU ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hib vaccine is in the pentavalent schedule, so epiglottitis is now rare in Bhutanese children — think of it in unvaccinated children and in adults with severe sore throat and a normal-looking pharynx ${r(1)} ${LB.loc()}. IMNCI lists it among stridor causes: soft stridor, septic, little cough, drooling, cannot drink ${r(2)}. In a district hospital: give oxygen, keep the child upright with the mother, do not examine the throat, call the most experienced airway person and arrange urgent transfer with a doctor able to bag-mask ventilate ${LB.loc()} ${P("croup-child", "Croup")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Definition", "Bacterial cellulitis of epiglottis and supraglottis " + r(1)],
["Epidemiology", "Almost eliminated in vaccinated children; now mainly adults with comorbidities " + r(1)],
["Organisms", "Hib (unvaccinated), S. pneumoniae, S. aureus, nontypeable H. influenzae, streptococci, Moraxella, Klebsiella " + r(1)],
["Non-infective", "Caustic or thermal injury, autoimmune " + r(1)],
["Course", "Children: asphyxia within hours. Adults: peak > 24 h " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Nasopharyngeal bacteria spread to the epiglottis, vallecula, aryepiglottic folds and arytenoids (Hib also by bloodstream). The swollen supraglottis obstructs the airway and prevents clearing secretions — hence drooling. Distress and crying increase turbulent flow and can precipitate complete obstruction ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Lateral neck X-ray", "Only in milder, low-suspicion cases; not accurate; never delays airway care " + r(1)],
["Adults: laryngoscopy", "Flexible scope often safe in adults, but may provoke collapse " + r(1)],
["Steroids", "Not addressed by Merck " + LB.exp("STEROIDS")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sudden sore throat, painful swallowing, drooling, fever, toxic and anxious child ${r(1)}.</li>
<li>Soft inspiratory stridor, muffled voice, little or no cough ${r(1)} ${r(2)}.</li>
<li>Tripod position: sitting forward, neck extended, jaw thrust, mouth open ${r(1)}.</li>
<li>Pharynx may look normal ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Barking cough, hoarse, 6–36 months, gradual", "Croup " + P("croup-child", "Croup")],
["Grey membrane, bull neck, unvaccinated", "Diphtheria " + P("diphtheria", "Diphtheria")],
["Neck stiffness, swelling, trismus", "Retropharyngeal/deep neck abscess " + P("deep-neck-infection", "Deep neck infection")],
["Sudden choking episode", "Foreign body " + P("ent-foreignbody", "Foreign body")],
["Urticaria, wheeze, allergen", "Anaphylaxis " + P("anaphylaxis-child", "Anaphylaxis")],
["Toxic child after croup-like illness", "Bacterial tracheitis " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is clinical; confirm by laryngoscopy in theatre (cherry-red swollen epiglottis) ${r(1)}.</li>
<li>Lateral neck X-ray (thumb sign) only if stable and low suspicion ${r(1)}.</li>
<li>Epiglottic surface swab and blood culture after airway secured ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Stridor: epiglottitis vs croup and ceftriaxone dose", html: `<div class="calc" data-calc="epigcroup"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Airway first:</b> keep the child calm and upright; humidified oxygen; no throat exam ${r(1)}.</li>
<li>Call senior anaesthesia, ENT, paediatrics/ICU (institutional protocol) ${r(1)}.</li>
<li><b>Children:</b> intubate in theatre; tracheostomy if impossible; ETT until stable 24–48 h (usually &lt; 60 h) ${r(1)}.</li>
<li><b>If arrest before airway:</b> bag-mask ventilation ${r(1)}.</li>
<li><b>Adults:</b> fibreoptic intubation if severe; otherwise ICU with intubation and cricothyrotomy tray at bedside ${r(1)}.</li>
<li><b>Antibiotics:</b> ${dr("ceftriaxone")} 50–75 mg/kg IV once daily (max 2 g) or ${dr("cefotaxime")}; narrow to culture ${r(1)}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose"], [
[dr("ceftriaxone"), "50–75 mg/kg IV once daily, max 2 g " + r(1)],
[dr("cefotaxime"), "Alternative third-generation cephalosporin " + r(1)],
[dr("vancomycin"), "Add if MRSA suspected " + LB.exp("MRSA")],
["Hib vaccine", "Prevention " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> fulminant — airway in theatre ${r(1)}.</li>
<li><b>Adults:</b> slower; ICU observation; comorbidities common ${r(1)}.</li>
<li><b>Contacts of Hib cases:</b> rifampicin prophylaxis per local policy ${LB.exp("HIB PROPHYLAXIS")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Unvaccinated 4-year-old, drooling, tripod", "Don't examine; theatre airway " + r(1)],
["Adult: severe sore throat, normal pharynx, muffled voice", "Suspect epiglottitis — ENT scope in safe setting " + r(1)],
["Child stops sitting up, becomes quiet", "Impending failure — bag-mask, emergency airway " + r(1)],
["Doctor wants X-ray first", "No — X-ray never delays airway " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Complete airway obstruction, hypoxic arrest, death ${r(1)}.</li><li>Epiglottic abscess; bacteraemia, pneumonia, meningitis with Hib ${r(1)} ${LB.exp("HIB SPREAD")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Extubate when leak/swelling settles; complete antibiotics ${r(1)}.</li><li>Check and complete vaccination ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Stridor + drooling + toxic", [F.s("Keep calm, upright, oxygen"), F.a, F.d("Respiratory arrest?"), F.a, F.b([["Yes", F.s("Bag-mask ventilate")], ["No", F.s("Call airway team")]]), F.a, F.d("Child?"), F.a, F.b([["Yes", F.s("Intubate in theatre")], ["No", F.s("Fibreoptic/ICU observation")]]), F.a, F.e("Cultures + IV ceftriaxone")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Tongue depressor exam", "Complete obstruction", "Avoid " + r(1)],
["Sending to X-ray", "Collapse en route", "Treat clinically " + r(1)],
["Calling it croup without barking cough", "Delay", "Drooling + no bark = epiglottitis " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hallmark that separates epiglottitis from croup?", "Drooling without a barking cough.")}
${qa("Intern/MO", "X-ray sign of epiglottitis?", "Thumb sign (swollen epiglottis).")}
${qa("Registrar", "Ceftriaxone dose?", "50–75 mg/kg IV once daily, max 2 g.")}
${qa("Specialist", "Where should a child's airway be secured?", "In theatre by experienced staff, with tracheostomy back-up.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Epiglottitis. Cheng AG. Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/epiglottitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness (IMNCI) 2024. Module 3 — stridor differential diagnosis.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck epiglottitis", "<span class='pass'>Read</span>", "Jun 2026"],
["Bhutan IMNCI 2024", "<span class='pass'>Read</span>", "Stridor table"],
["Steroids, MRSA, Hib prophylaxis", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
