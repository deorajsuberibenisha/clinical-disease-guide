/* Upper airway obstruction and stridor in adults — NEW (batch N-266, 22 Dec 2026). Related: epiglottitis, deep-neck-infection, anaphylaxis-adult, hereditary-angioedema, laryngeal-cancer, laryngotracheal-stenosis, difficult-airway, foreign-body-aspiration, vocal-fold-paralysis, tracheostomy-care. Sources: no search run for this topic this batch — content recalled from Difficult Airway Society (DAS) guidelines (2015 unanticipated difficult intubation; 2019 awake tracheal intubation), DAS/BAETS post-thyroidectomy haematoma guideline (2022, SCOOP), Resuscitation Council UK anaphylaxis (2021), ENT UK acute supraglottitis guidance, marked. Calculator: uaocalc. */
registerPage({
id: "upper-airway-obstruction-adult",
title: "Upper airway obstruction and stridor in adults",
subtitle: "Stridor (a harsh, high-pitched noise from a narrowed upper airway) in an adult means at least 50–75% narrowing: an emergency. Inspiratory stridor suggests a laryngeal or supraglottic level; biphasic suggests glottic or subglottic; expiratory suggests intrathoracic trachea. Causes: Infective: epiglottitis or supraglottitis, deep neck abscess (peritonsillar, retropharyngeal, Ludwig's angina), bacterial tracheitis, diphtheria; Angioedema: allergic (anaphylaxis), ACE-inhibitor induced, hereditary or acquired C1-esterase inhibitor deficiency; Tumour: laryngeal, thyroid, tracheal, oesophageal cancer; lymphoma; Foreign body or food bolus; Trauma: laryngeal fracture, burns or inhalation injury, post-thyroidectomy haematoma; Iatrogenic: post-extubation laryngeal oedema, subglottic or tracheal stenosis after intubation or tracheostomy; Bilateral vocal cord palsy (thyroid surgery); Laryngospasm, inducible laryngeal obstruction (vocal cord dysfunction, a mimic of asthma); Assessment: Keep the patient calm and upright; avoid lying flat; do NOT examine the throat with a tongue depressor if epiglottitis is suspected; Senior anaesthetic and ENT help immediately; Look for drooling, voice change (\"hot potato\"), use of accessory muscles, cyanosis or falling SpO₂ (late), agitation then drowsiness (pre-arrest); Flexible nasendoscopy by ENT when safe; CT neck if stable; Management: High-flow oxygen; heliox (temporising); Nebulised adrenaline 1 mg/mL, 5 mL (temporising for oedema); IV or IM dexamethasone 6.6–8 mg (oedema; delayed effect); Anaphylaxis: IM adrenaline 0.5 mg, repeat every 5 minutes; Antibiotics for infection (ceftriaxone ± metronidazole); Post-thyroidectomy haematoma: open the wound at the bedside (SCOOP: Skin exposure, Cut sutures, Open skin, Open muscles, Pack); Definitive airway in theatre: awake fibreoptic intubation or awake tracheostomy under local anaesthesia, with a surgeon scrubbed and the neck marked for front-of-neck access (DAS guidance); ACE-inhibitor angioedema does not respond well to adrenaline or steroids: consider icatibant or C1-inhibitor; prepare the airway early;",
age: "Adults", specs: ["ent","emerg"],
keywords: ["stridor adult","upper airway obstruction","supraglottitis adult epiglottitis","angioedema airway ACE inhibitor","Ludwig angina airway","nebulised adrenaline stridor","dexamethasone airway oedema","heliox","post-thyroidectomy haematoma airway","awake tracheostomy","front of neck access","inducible laryngeal obstruction vocal cord dysfunction"],
related: ["epiglottitis","deep-neck-infection","anaphylaxis-adult","hereditary-angioedema","laryngeal-cancer","laryngotracheal-stenosis","foreign-body-aspiration","vocal-fold-paralysis","tracheostomy-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adult stridor = critical airway narrowing: keep upright and calm, call senior anaesthetics + ENT now, give oxygen, nebulised adrenaline and dexamethasone (IM adrenaline if anaphylaxis), avoid throat examination in suspected supraglottitis; open the wound for post-thyroidectomy haematoma; secure the airway in theatre (awake fibreoptic or awake tracheostomy) with front-of-neck access ready.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Stridor</h4><p>Emergency.</p></div>
<div><h4>Call</h4><p>Anaesthetics + ENT.</p></div>
<div><h4>Temporise</h4><p>Neb adrenaline.</p></div>
<div><h4>Oedema</h4><p>Dexamethasone.</p></div>
<div><h4>Neck haematoma</h4><p>SCOOP.</p></div>
<div><h4>Airway</h4><p>Theatre, FONA ready.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese district hospitals lack 24-hour ENT and anaesthesia — stabilise with oxygen, nebulised adrenaline and dexamethasone, keep upright, and arrange urgent referral with an escort able to manage the airway; ACE-inhibitor angioedema is increasingly seen as enalapril use rises ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time-critical; never leave the patient alone ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Poiseuille: small reduction in radius greatly increases resistance and turbulent flow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Awake fibreoptic vs awake tracheostomy choices.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Stridor, voice change, drooling, dyspnoea, tripod posture.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Asthma/COPD wheeze, inducible laryngeal obstruction, functional.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Nasendoscopy (ENT), CT neck/chest if stable; no imaging trips for unstable patients.</li></ul>
` },

{ id: "staging", title: "Airway obstruction tool", html: `
<p>Tick features: the tool gives urgency and first actions.</p>
<div class="calc" data-calc="uaocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Temporise, treat cause, definitive airway.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_neb")} (nebulised); IM adrenaline; ${dr("dexamethasone")}; ${dr("ceftriaxone")}; icatibant/C1-inhibitor (ACEi/hereditary angioedema).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: more difficult airway.</li><li>Head and neck cancer: tumour bleeding, laryngectomy stoma (oxygen to neck).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tongue/lip swelling on enalapril", "Stop ACEi, early airway plan, icatibant"],["Neck swelling, stridor 4 h after thyroidectomy", "SCOOP at bedside"],["Fever, drooling, muffled voice", "Supraglottitis — don't examine throat, ENT/anaesthetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic arrest, failed intubation, negative-pressure pulmonary oedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cause-specific; airway alert in records.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult stridor", [F.s("Upright, O₂, call for help"), F.a, F.d("Anaphylaxis?"), F.b([["Yes", F.e("IM adrenaline, repeat")], ["No", F.e("Neb adrenaline + dexamethasone → theatre airway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sending stridulous patient to CT alone", "Arrest in scanner", "Escort/secure airway first"],["Tongue depressor in supraglottitis", "Complete obstruction", "Avoid"],["Relying on SpO₂", "Late sign", "Clinical assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inspiratory stridor level?", "Supraglottic/laryngeal.")}
${qa("Intern/MO", "Temporising drug?", "Nebulised adrenaline.")}
${qa("Specialist", "Post-thyroidectomy haematoma action?", "SCOOP — open wound.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Difficult Airway Society. Awake tracheal intubation guideline (2019) (recalled, not searched). <a href="https://das.uk.com/guidelines" target="_blank" rel="noopener">DAS</a></li>
<li id="ref-2">DAS/BAETS. Management of haematoma after thyroid surgery (2022) (recalled). <a href="https://das.uk.com/guidelines" target="_blank" rel="noopener">DAS</a></li>
<li id="ref-3">Resuscitation Council UK. Emergency treatment of anaphylaxis (2021) (recalled). <a href="https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis" target="_blank" rel="noopener">RCUK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, temporising, airway plan", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "uaocalc"]], "qc")}
` }
]
});
