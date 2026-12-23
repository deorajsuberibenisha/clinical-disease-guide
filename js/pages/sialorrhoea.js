/* Sialorrhoea (drooling) in neurological disease — NEW (batch N-270, 22 Dec 2026). Related: parkinsons-adult, mnd-adult, cerebral-palsy, stroke-adult, oropharyngeal-dysphagia, aspiration-pneumonia, xerostomia, schizophrenia, salivary-gland-disorders, palliative-care. Sources: no search run for this topic this batch — content recalled from NICE NG42 (MND, 2016/2019: glycopyrronium/hyoscine/atropine/amitriptyline, botulinum toxin), NICE NG71 (Parkinson's, 2017: glycopyrronium, botulinum toxin A), NICE NG62 (cerebral palsy under 25s, 2017), MDS evidence-based review of treatments for non-motor PD symptoms (2019), incobotulinumtoxinA SIAXI trial (2019), marked. Calculator: droolcalc. */
registerPage({
id: "sialorrhoea",
title: "Sialorrhoea (drooling) in neurological disease",
subtitle: "Drooling is usually caused by poor oral control and reduced swallowing frequency rather than excess saliva production. It is common in Parkinson's (up to 70–80% in advanced disease), MND/ALS (about half), cerebral palsy (10–40%), stroke, and other neurodisability. It causes social embarrassment, skin breakdown, dehydration, and aspiration (posterior drooling: chest infections). Assessment: severity and frequency (Drooling Severity and Frequency Scale, or the Drooling Impact Scale in children); posture (head flexion), dental and oral health, nasal obstruction, medicines that increase saliva (clozapine, cholinesterase inhibitors), reflux; swallowing assessment (SLT; aspiration risk); goals of patient and carers. Management (stepwise; NICE NG42 for MND, NG71 for Parkinson's, NG62 for cerebral palsy, recalled): Non-drug: posture and seating (head support), oral motor therapy and behavioural cues (prompting to swallow), chewing gum or sweets in Parkinson's, treat nasal obstruction and dental problems, wrist bands or bibs; Anticholinergics (watch cognition, constipation, retention, thick secretions): Glycopyrronium bromide (oral; does not cross the blood–brain barrier, so preferred in Parkinson's and older adults; licensed for children with CP); Hyoscine hydrobromide patch (1.5 mg every 72 hours; confusion risk); Atropine 1% eye drops given sublingually (1–2 drops, up to four times daily); Amitriptyline (in MND, also helps mood and sleep); Botulinum toxin injections into the parotid and submandibular glands (ultrasound-guided; effect lasts 3–4 months; incobotulinumtoxinA is licensed for chronic sialorrhoea). Side effects: dry mouth, swallowing difficulty; Radiotherapy to the salivary glands (older or palliative patients when other options fail); Surgery (children with CP: submandibular duct relocation or gland excision); Thick tenacious secretions (MND): reduce anticholinergics, humidification, carbocisteine, saline nebulisers, papaya or pineapple juice, suction;",
age: "All ages (children with neurodisability, adults with neurodegenerative disease)", specs: ["neuro","rehab","paeds"],
keywords: ["sialorrhoea","drooling management","drooling Parkinson's disease","drooling motor neurone disease","drooling cerebral palsy children","glycopyrronium drooling","hyoscine patch drooling","sublingual atropine drops","botulinum toxin salivary glands","clozapine hypersalivation","thick secretions MND carbocisteine","posterior drooling aspiration"],
related: ["parkinsons-adult","mnd-adult","stroke-adult","oropharyngeal-dysphagia","aspiration-pneumonia","xerostomia","schizophrenia","salivary-gland-disorders","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Drooling is mostly poor oral control, not excess saliva; assess severity, posture, swallow (aspiration), medicines (clozapine, ChEIs); start with posture and behavioural measures, then glycopyrronium (preferred in older/PD — least central effects), hyoscine patch or sublingual atropine drops (amitriptyline in MND); botulinum toxin to salivary glands for persistent cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Poor control.</p></div>
<div><h4>First</h4><p>Posture, cues.</p></div>
<div><h4>Drug</h4><p>Glycopyrronium.</p></div>
<div><h4>Alt</h4><p>Atropine drops SL.</p></div>
<div><h4>Persistent</h4><p>Botulinum toxin.</p></div>
<div><h4>Watch</h4><p>Aspiration.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Glycopyrronium and botulinum toxin may be hard to obtain in Bhutan; atropine 1% eye drops used sublingually and amitriptyline are practical options, together with seating/positioning advice for children with cerebral palsy from physiotherapists ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distressing, often treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced swallow frequency, lip seal, head control; bradykinesia (PD); bulbar weakness (MND).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of first anticholinergic; toxin product and dosing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Anterior drooling; posterior pooling with cough/chest infections.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug-induced hypersalivation, oral infection, oesophageal obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Severity scales; SLT swallow assessment.</li></ul>
` },

{ id: "staging", title: "Drooling management tool", html: `
<p>Enter condition and features: the tool suggests a stepwise plan.</p>
<div class="calc" data-calc="droolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise non-drug → anticholinergic → toxin.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Glycopyrronium; hyoscine patch; ${dr("atropine")} 1% drops sublingually; ${dr("amitriptyline")}; botulinum toxin; carbocisteine (thick secretions).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with CP: glycopyrronium (licensed), surgery options.</li><li>Clozapine hypersalivation: hyoscine or glycopyrronium, raise head at night.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PD with constant drooling, mild cognitive impairment", "Glycopyrronium (avoid hyoscine), toxin if fails"],["MND with thick secretions on hyoscine", "Reduce anticholinergic, carbocisteine, humidify"],["Child with CP, soaking clothes", "Positioning, oral motor therapy, glycopyrronium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, skin breakdown, isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review effect and side effects at 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Troublesome drooling", [F.s("Posture, cues, review drugs"), F.a, F.d("Still troublesome?"), F.b([["Yes", F.e("Glycopyrronium/atropine drops → botulinum toxin")], ["No", F.e("Continue measures")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Hyoscine in cognitively impaired PD", "Confusion", "Glycopyrronium"],["Over-drying in MND", "Thick secretions", "Balance"],["Ignoring posterior drooling", "Aspiration", "Swallow assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause of drooling in PD?", "Reduced swallowing, not excess saliva.")}
${qa("Intern/MO", "Anticholinergic with least CNS effects?", "Glycopyrronium.")}
${qa("Specialist", "Toxin injection sites?", "Parotid and submandibular glands.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG42. Motor neurone disease (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng42" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG71. Parkinson's disease in adults (recalled). <a href="https://www.nice.org.uk/guidance/ng71" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG62. Cerebral palsy in under 25s (recalled). <a href="https://www.nice.org.uk/guidance/ng62" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, drugs, toxin", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "droolcalc"]], "qc")}
` }
]
});
