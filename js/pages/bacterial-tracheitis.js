/* Bacterial tracheitis — NEW (batch N-389, 22 Dec 2026). Related: croup-child, epiglottitis, stridor-approach-child, foreign-body-aspiration, pneumonia-child, tracheostomy-care, peritonsillar-abscess, anaphylaxis-child, measles-child, bronchiolitis-child. Sources (search summaries): Tebruegge et al., Bacterial tracheitis — tremendously rare, but truly important: a systematic review, J Pediatr Infect Dis 2009 (72% airway intervention, organisms, mortality); Kuo & Parikh review PMC2719512 (changing presentation, Moraxella); MSD Manual Professional, Bacterial tracheitis (vancomycin + ceftriaxone, laryngoscopy, X-ray, monitoring). Age, precursors, clinical contrasts with croup/epiglottitis, complications and duration recalled, marked. Calculator: tracheitiscalc. */
registerPage({
id: "bacterial-tracheitis",
title: "Bacterial tracheitis",
subtitle: "Systematic review 2009 (19 reports, 300 patients) and MSD Manual (via search summary): about 72% needed intubation or tracheostomy; organisms — Staphylococcus aureus 41%, Haemophilus influenzae 18%, Streptococcus pneumoniae 15%, Moraxella catarrhalis 13%, S. pyogenes 9%; reported mortality 0–40%; timely intubation prevents complete obstruction; diagnosis by direct laryngoscopy/bronchoscopy (thick purulent membranes), lateral neck X-ray shows irregular subglottic narrowing; empirical IV vancomycin plus ceftriaxone, narrowed by culture; cardiopulmonary monitoring 2–3 days; newer series — older children, less toxicity, Moraxella more common. Recalled: follows viral croup/influenza; age 3–8 years; high fever, toxic, brassy cough, stridor not responding to nebulised adrenaline or steroids; can lie flat (unlike epiglottitis), no drooling usually; complications — complete obstruction, cardiac arrest, toxic shock, pneumonia, ARDS; antibiotics 10–14 days.",
age: "Children (usually 3–8 years); rarely adults", specs: ["paeds","picu","ent","emerg"],
keywords: ["bacterial tracheitis","membranous croup","pseudomembranous croup","bacterial croup","laryngotracheobronchitis bacterial","croup not improving","toxic croup","tracheitis child","purulent tracheitis"],
related: ["croup-child","epiglottitis","stridor-approach-child","foreign-body-aspiration","pneumonia-child","tracheostomy-care","peritonsillar-abscess","anaphylaxis-child","measles-child","bronchiolitis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with "croup" who becomes toxic with high fever, a brassy cough, thick secretions and stridor that does not improve with nebulised adrenaline and dexamethasone may have bacterial tracheitis — a rare but life-threatening infection of the trachea with sloughing membranes; keep the child calm, give oxygen, call the most senior airway team (anaesthesia/ENT), plan intubation in theatre, and start IV antibiotics covering Staphylococcus aureus.${r(1,2)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Severe croup.</p></div>
<div><h4>But</h4><p>Toxic, high fever.</p></div>
<div><h4>No response</h4><p>Adrenaline, steroid.</p></div>
<div><h4>Airway</h4><p>~7 in 10 intubated.</p></div>
<div><h4>Antibiotics</h4><p>Anti-staph + ceftriaxone.</p></div>
<div><h4>Bug</h4><p>S. aureus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with croup not settling after nebulised adrenaline and dexamethasone at a BHU or district hospital should be kept calm on the parent's lap with oxygen and referred urgently with a doctor and airway equipment to a hospital with anaesthesia (regional referral hospitals or JDWNRH); start ${dr("ceftriaxone")} plus ${dr("cloxacillin")} before transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (under 1 per 100,000 children a year) but now one of the commonest causes of life-threatening upper airway infection since Hib vaccine reduced epiglottitis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Viral injury (parainfluenza, influenza, measles) to tracheal mucosa allows bacterial superinfection; subglottic oedema, purulent exudate and sloughed mucosal membranes obstruct the airway and can block an endotracheal tube.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Older series name S. aureus as the main organism; some newer series find Moraxella catarrhalis more often and a milder course with fewer ICU admissions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Prodrome of viral croup for 2–5 days, then sudden worsening.</li><li>High fever, toxic appearance, brassy cough, inspiratory or biphasic stridor, thick secretions.</li><li>Child usually prefers lying flat and does not drool (unlike epiglottitis).</li><li>Poor or no response to nebulised adrenaline.</li><li>Late: fatigue, hypoxia, silent chest — imminent arrest.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Viral croup", "Not toxic; responds to adrenaline/steroid"],["Epiglottitis", "Sitting forward, drooling, muffled voice, no cough"],["Retropharyngeal abscess", "Neck stiffness, torticollis, dysphagia"],["Foreign body", "Sudden choking episode, no fever"],["Diphtheria", "Unvaccinated, grey adherent pharyngeal membrane"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Do not distress the child: avoid throat examination and cannulation before airway is secured if obstruction is severe.</li><li>Laryngoscopy/bronchoscopy in theatre: purulent membranes in trachea — diagnostic and therapeutic.</li><li>Lateral neck X-ray only if stable: irregular subglottic narrowing, ragged tracheal margins.</li><li>After airway: blood count, CRP, blood culture, tracheal aspirate Gram stain and culture, viral testing.</li></ul>
` },

{ id: "staging", title: "Tracheitis tool", html: `
<p>Enter findings: the tool grades concern and lists immediate actions.</p>
<div class="calc" data-calc="tracheitiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Keep calm with parent; oxygen; continuous monitoring; call senior anaesthesia/ENT.${r(1,2)}</li><li>Secure the airway in theatre (gas induction, smaller tube, bronchoscopic removal of membranes); frequent suctioning — tubes block.</li><li>IV antibiotics: ${dr("vancomycin")} (or ${dr("cloxacillin")} where MRSA is uncommon) plus ${dr("ceftriaxone")}; narrow by culture; total 10–14 days.</li><li>ICU care for 2–3 days; extubate when air leak around tube and secretions fall.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Nebulised adrenaline and ${dr("dexamethasone")} may be tried as for croup but lack of response is a warning sign; antipyretics; avoid sedation outside a controlled airway setting.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Measles or influenza season: higher risk; vaccinate.</li><li>Tracheostomy children: tracheitis presents with purulent secretions and fever.</li><li>Adults: rare; consider in immunosuppressed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rural hospital, no anaesthetist, worsening stridor", "Oxygen, nebulised adrenaline, antibiotics, escorted transfer with bag-mask and smallest tubes"],["Intubated child desaturates suddenly", "Tube blocked by membrane — suction, change tube"],["Toxic shock features", "Fluids, inotropes, add clindamycin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Complete airway obstruction, cardiopulmonary arrest, pneumonia, toxic shock syndrome, ARDS, subglottic stenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review for stridor after extubation; ENT review if persistent noisy breathing (subglottic stenosis).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe croup", [F.s("Nebulised adrenaline + dexamethasone"), F.a, F.d("Toxic, high fever, no response?"), F.b([["Yes", F.e("Airway team, theatre, IV antibiotics")], ["No", F.e("Manage as croup")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated adrenaline nebs while child tires", "Delays airway", "Escalate after poor response"],["Examining throat or forcing X-ray", "Can precipitate obstruction", "Keep calm, airway first"],["Forgetting suction of tube", "Tube blockage, arrest", "Frequent suctioning"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism?", "Staphylococcus aureus.")}
${qa("Intern/MO", "How does it differ from viral croup?", "Toxic, high fever, poor response to adrenaline and steroid.")}
${qa("Specialist", "Proportion needing airway intervention?", "About 70%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tebruegge M et al. Bacterial tracheitis: a systematic review. J Pediatr Infect Dis 2009 (via search summary). <a href="https://www.doi.org/10.3233/JPI-2009-0179" target="_blank" rel="noopener">DOI</a></li>
<li id="ref-2">MSD Manual Professional. Bacterial tracheitis (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/respiratory-disorders-in-young-children/bacterial-tracheitis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Organisms, intubation rate, antibiotics", "<span class='warn'>Search summary</span>", "Review/MSD"],["Clinical contrasts, durations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tracheitiscalc"]], "qc")}
` }
]
});
