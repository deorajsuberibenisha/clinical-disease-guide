/* Laryngopharyngeal reflux (LPR) — NEW (batch N-271, 22 Dec 2026). Related: gerd-adult, globus-sensation, hoarseness-laryngeal, chronic-cough-adult, laryngeal-cancer, eosinophilic-oesophagitis, rhinosinusitis-adult, inducible-laryngeal-obstruction, achalasia-dysphagia, asthma-adult. Sources: no search run for this topic this batch — content recalled from Lechien JR, et al. Dubai definition and diagnostic criteria of LPR (IFOS 2023 consensus), AAO-HNS clinical practice guideline on hoarseness (2018: laryngoscopy before anti-reflux therapy unless GERD symptoms), Belafsky RSI (2002) and RFS (2001), ACG 2022 GERD guideline (extra-oesophageal symptoms, PPI trial limits), Cochrane PPI for LPR (Gooi 2014), marked. Calculator: lprcalc. */
registerPage({
id: "laryngopharyngeal-reflux",
title: "Laryngopharyngeal reflux (LPR)",
subtitle: "Retrograde flow of gastric contents (acid, pepsin, bile) up to the larynx and pharynx, causing throat symptoms. Heartburn is often absent (\"silent reflux\"). LPR is a common label in ENT clinics but is over-diagnosed: there is no gold-standard test and laryngeal signs are non-specific. Symptoms: chronic throat clearing, hoarseness (worse in the morning), globus, chronic cough, excess throat mucus or postnasal drip sensation, mild dysphagia, sore throat, choking episodes (laryngospasm). Signs on laryngoscopy: posterior laryngeal (interarytenoid) oedema and erythema, pseudosulcus, diffuse laryngeal oedema, thick mucus. These are also seen in healthy people, smokers, voice misuse and allergy. Scores: Reflux Symptom Index (RSI; over 13 is abnormal), Reflux Finding Score (RFS; over 7), Reflux Symptom Score. Differential (exclude first): Laryngeal cancer: persistent hoarseness over 3 weeks, especially in smokers. Needs laryngoscopy before attributing it to reflux; Vocal fold lesions, muscle tension dysphonia, postnasal drip (rhinosinusitis), asthma, ACE-inhibitor cough, chronic cough hypersensitivity, eosinophilic oesophagitis, Zenker's diverticulum; Investigations: laryngoscopy (essential for persistent hoarseness); 24-hour multichannel intraluminal impedance-pH monitoring with hypopharyngeal sensors (HEMII-pH) if available, for non-responders or before surgery; salivary pepsin tests (limited validity); endoscopy if alarm features (dysphagia, weight loss, bleeding, anaemia, age over 55 with new dyspepsia). Management: Lifestyle and diet: avoid late meals (at least 3 hours before bed), raise the head of the bed, weight loss, stop smoking, reduce alcohol, caffeine, fatty, spicy and acidic foods and fizzy drinks; a low-acid diet; Alginates after meals and at bedtime (form a raft; may help non-acid reflux); PPI trial: twice daily (e.g. omeprazole 20 mg before breakfast and dinner) for 8–12 weeks. Response rates in trials are similar to placebo for many, so set a clear time limit and stop if no benefit (don't continue indefinitely); Voice therapy for associated muscle tension dysphonia; treat coexisting rhinitis or cough hypersensitivity (e.g. neuromodulators); Fundoplication: only for proven reflux with objective testing and good PPI response (results for throat symptoms are less predictable);",
age: "Adults (paediatric LPR is uncommon and overdiagnosed)", specs: ["ent","gi"],
keywords: ["laryngopharyngeal reflux","silent reflux","chronic throat clearing","hoarseness reflux","globus reflux","reflux symptom index RSI","reflux finding score","PPI trial twice daily LPR","alginate reflux throat","hypopharyngeal impedance pH monitoring","persistent hoarseness laryngoscopy","LPR overdiagnosis"],
related: ["gerd-adult","globus-sensation","hoarseness-laryngeal","chronic-cough-adult","laryngeal-cancer","eosinophilic-oesophagitis","rhinosinusitis-adult","inducible-laryngeal-obstruction","achalasia-dysphagia","asthma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">LPR causes throat clearing, hoarseness, globus and cough, often without heartburn; laryngeal signs are non-specific, so exclude cancer (laryngoscopy for hoarseness &gt; 3 weeks, especially smokers) and other causes; treat with diet/lifestyle and alginates, a time-limited 8–12-week twice-daily PPI trial (stop if no benefit), voice therapy; reserve surgery for objectively proven reflux.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Throat clearing.</p></div>
<div><h4>Score</h4><p>RSI &gt; 13.</p></div>
<div><h4>Exclude</h4><p>Cancer.</p></div>
<div><h4>First</h4><p>Lifestyle + alginate.</p></div>
<div><h4>PPI</h4><p>8–12 wk bd, then stop.</p></div>
<div><h4>Surgery</h4><p>Proven only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, throat symptoms are common with smoking, doma (betel nut) chewing, spicy food and late heavy meals — but hoarseness lasting more than 3 weeks needs ENT laryngoscopy (JDWNRH/regional) to exclude laryngeal cancer before treating as reflux ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common symptom cluster, weak diagnostic tests ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pepsin and acid injure laryngeal mucosa (less protected than oesophagus); vagal reflexes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria; PPI efficacy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Throat symptoms ± heartburn; laryngeal oedema/erythema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Laryngeal cancer, vocal fold lesions, postnasal drip, asthma, ACEi cough.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Laryngoscopy; HEMII-pH if refractory; endoscopy for alarm features.</li></ul>
` },

{ id: "staging", title: "Reflux Symptom Index", html: `
<p>Enter RSI items: the tool totals and suggests next steps.</p>
<div class="calc" data-calc="lprcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle, alginate, PPI trial, voice therapy.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")} (bd trial); alginate (Gaviscon Advance); avoid long-term PPI without benefit.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Singers/teachers: voice therapy.</li><li>Infants: physiological reflux common — avoid PPIs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Smoker, hoarse 6 weeks, 'reflux'", "Urgent laryngoscopy — exclude cancer"],["No response after 12 weeks PPI bd", "Stop PPI; reconsider diagnosis, impedance testing"],["Throat clearing + nasal drip", "Treat rhinosinusitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic laryngitis, contact granuloma, subglottic stenosis (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 8–12 weeks; stop/step down.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic throat symptoms", [F.s("Hoarseness > 3 wk / red flags?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Laryngoscopy first")], ["No", F.e("Lifestyle + alginate ± PPI 8–12 wk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating hoarseness as reflux without scope", "Missed cancer", "Laryngoscopy"],["Indefinite PPI without benefit", "Side effects, cost", "Time-limited trial"],["Ignoring diet timing", "Persisting symptoms", "No late meals"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Abnormal RSI?", "&gt; 13.")}
${qa("Intern/MO", "PPI trial regimen?", "Twice daily for 8–12 weeks.")}
${qa("Specialist", "Objective test?", "Hypopharyngeal-oesophageal impedance-pH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lechien JR, et al. Dubai definition and diagnostic criteria of LPR (2023) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/37155345/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Stachler RJ, et al. AAO-HNS clinical practice guideline: hoarseness (2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29494321/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Katz PO, et al. ACG clinical guideline for GERD (2022) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/34807007/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, scores, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "lprcalc"]], "qc")}
` }
]
});
