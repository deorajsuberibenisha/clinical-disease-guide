/* Stridor in children: approach — NEW (batch N-223, 22 Dec 2026). Related: croup-child, epiglottitis, laryngomalacia, foreign-body-aspiration, deep-neck-infection, anaphylaxis-child, difficult-airway, peritonsillar-abscess, vocal-fold-paralysis, infantile-haemangioma. Sources (search summaries): AAFP 1999 Diagnosis of stridor in children (Leung &amp; Cho); StatPearls NBK525995; PMC6196318; Pediatrics in Review 2015 stridor (Stony Brook); MSD/Merck Manual stridor and table of causes: laryngomalacia commonest chronic, croup commonest acute; acute with fever and drooling → epiglottitis or bacterial tracheitis; croup low fever, barking cough, inspiratory stridor, hoarseness; epiglottitis cherry-red epiglottis visualised in controlled environment, rare since Hib, no tongue depressor; foreign body peak 1–2 years, afebrile; bacterial tracheitis croup-like not responding to therapy; laryngomalacia infant, worse with feeding/agitation/supine; biphasic = fixed glottic/subglottic (e.g. haemangioma); expiratory = intrathoracic; establish airway in severe distress; heliox provisional relief. Doses, diphtheria, haemangioma propranolol, red flags recalled, marked. Calculator: stridorcalc. */
registerPage({
id: "stridor-approach-child",
title: "Stridor in children: approach",
subtitle: "Stridor is a harsh, high-pitched sound from turbulent airflow through a narrowed upper airway. Its timing localises the level: inspiratory means supraglottic or glottic; biphasic means glottic, subglottic or fixed; expiratory means intrathoracic trachea or bronchi. Croup is the commonest cause of acute stridor and laryngomalacia the commonest cause of chronic stridor. Acute causes: Croup: 6 months to 3 years, barking cough, coryza, low fever, worse at night; Foreign body aspiration: peak 1–2 years, sudden choking, no fever; Anaphylaxis or angioedema: urticaria, swelling, allergen exposure; Epiglottitis: toxic, drooling, tripod posture, muffled voice, little cough; rare since Hib vaccine; Bacterial tracheitis: croup-like illness that fails to respond, high fever, toxic; Retropharyngeal or peritonsillar abscess, diphtheria (unvaccinated: grey membrane), and burns or inhalation injury; Chronic or recurrent causes: laryngomalacia (infant, worse supine, feeding or crying; mostly resolves by 12–24 months), vocal cord palsy, subglottic stenosis (after intubation), subglottic haemangioma (with cutaneous haemangiomas; treated with propranolol), vascular rings, laryngeal papillomatosis, tracheomalacia. Assessment: keep the child calm with the parent; avoid examining the throat or distressing the child if epiglottitis is possible. Assess severity (stridor at rest, recession, SpO₂, agitation or lethargy, cyanosis) and history (onset, fever, choking, vaccination, prior intubation, feeding problems). Management by cause: Croup: oral dexamethasone 0.15–0.6 mg/kg; nebulised adrenaline for moderate or severe; Anaphylaxis: IM adrenaline; Epiglottitis or tracheitis: senior airway expert (anaesthesia/ENT) for intubation in theatre, then IV ceftriaxone; Foreign body: rigid bronchoscopy; back blows or thrusts if choking; Chronic stridor: ENT referral for laryngoscopy. Red flags: feeding difficulty, failure to thrive, apnoea, cyanosis, progressive symptoms;",
age: "Children (infants to adolescents)", specs: ["paeds","ent","emerg"],
keywords: ["stridor child","noisy breathing infant","croup","epiglottitis","laryngomalacia","bacterial tracheitis","inhaled foreign body","subglottic stenosis","subglottic haemangioma","biphasic stridor","upper airway obstruction child","diphtheria membrane"],
related: ["croup-child","epiglottitis","laryngomalacia","foreign-body-aspiration","deep-neck-infection","anaphylaxis-child","peritonsillar-abscess","vocal-fold-paralysis","infantile-haemangioma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Croup is the commonest acute and laryngomalacia the commonest chronic cause; fever + drooling suggests epiglottitis or tracheitis — do not examine the throat; biphasic stridor implies a fixed glottic/subglottic lesion.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Inspiratory</h4><p>Supraglottic/glottic.</p></div>
<div><h4>Biphasic</h4><p>Subglottic/fixed.</p></div>
<div><h4>Acute</h4><p>Croup, FB, anaphylaxis.</p></div>
<div><h4>Toxic</h4><p>Epiglottitis, tracheitis.</p></div>
<div><h4>Chronic</h4><p>Laryngomalacia.</p></div>
<div><h4>Never</h4><p>Upset the child.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hib and DPT coverage is high in Bhutan, but check vaccination in every child with stridor (diphtheria, epiglottitis); keep nebulised adrenaline and oral dexamethasone in all hospitals and refer suspected foreign body to JDWNRH for bronchoscopy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Stridor signals upper airway narrowing ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Small paediatric airway: 1 mm oedema markedly increases resistance (Poiseuille).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Epiglottitis age range; heliox role.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Stridor, recession, hoarseness, drooling, cough type, fever.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stertor (pharyngeal), wheeze (lower airway).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; avoid tests that distress the child.</li><li>Lateral neck X-ray/CXR selectively; laryngoscopy/bronchoscopy.</li></ul>
` },

{ id: "staging", title: "Stridor tool", html: `
<p>Tick features: the tool suggests likely cause and action.</p>
<div class="calc" data-calc="stridorcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway first in severe distress.${r(2)}</li><li>Cause-specific treatment.${r(1)}</li><li>ENT for chronic stridor.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; ${dr("prednisolone")}; ${dr("adrenaline_neb")}; ${dr("adrenaline_im")}; ${dr("ceftriaxone")}; ${dr("propranolol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants &lt; 6 months with croup-like illness: think structural lesion.</li><li>Post-intubation: subglottic stenosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drooling, tripod, toxic 4-year-old", "Keep calm, call anaesthesia/ENT"],["'Croup' not improving, high fever", "Bacterial tracheitis"],["Sudden stridor while eating peanuts", "Foreign body — bronchoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Complete airway obstruction, hypoxia, arrest.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT for recurrent/chronic stridor.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with stridor", [F.s("Assess severity, keep calm"), F.a, F.d("Toxic/drooling?"), F.b([["Yes", F.e("Airway expert — epiglottitis/tracheitis")], ["No", F.e("Croup/FB/anaphylaxis pathways")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Examining throat in epiglottitis", "Obstruction", "Don't"],["Calling every stridor croup", "Missed FB/tracheitis", "Check history"],["Ignoring infant feeding issues", "Missed severe laryngomalacia", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest acute cause?", "Croup.")}
${qa("Intern/MO", "Commonest chronic cause in infants?", "Laryngomalacia.")}
${qa("Specialist", "Biphasic stridor suggests?", "Fixed glottic/subglottic lesion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP. Diagnosis of stridor in children (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/1999/1115/p2289.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">StatPearls. Stridor (NBK525995) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK525995" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">MSD Manual. Stridor (via search summary). <a href="https://www.msdmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/stridor" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, localisation, epiglottitis caution, tracheitis", "<span class='warn'>Search summary</span>", "AAFP/StatPearls/MSD"],["Doses, diphtheria, haemangioma, red flags", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "stridorcalc"]], "qc")}
` }
]
});
