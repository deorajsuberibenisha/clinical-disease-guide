/* Vestibular migraine — NEW (batch N-389, 22 Dec 2026). Related: headache-adult, vertigo-adult, vertigo-child, dizziness-approach, meniere-disease, vestibular-neuritis, motion-sickness, vestibular-schwannoma, tinnitus, headache-child. Sources (search summaries): Lempert et al., Vestibular migraine: diagnostic criteria, J Vestib Res 2012 (Bárány Society/IHS consensus, PubMed 23142830); ICHD-3 appendix A1.6.6 (ichd-3.org); PMC reviews (definite vs probable VM; ICHD-3 most restrictive). Epidemiology, triggers, differentials, acute treatment, preventives and rehabilitation recalled, marked. Calculator: vestmcalc. */
registerPage({
id: "vestibular-migraine",
title: "Vestibular migraine",
subtitle: "Bárány Society/IHS consensus and ICHD-3 appendix A1.6.6 (via search summary): at least 5 episodes of moderate or severe vestibular symptoms lasting 5 minutes to 72 hours; current or past migraine with or without aura; at least half of episodes with at least one migrainous feature (headache with 2 of unilateral, pulsating, moderate/severe, worse with activity; photophobia and phonophobia; visual aura); not better explained by another disorder; Bárány also defines probable vestibular migraine; ICHD-3 lists only definite VM; fewer than 10% meet criteria for migraine with brainstem aura. Recalled: commonest cause of recurrent spontaneous vertigo in adults, women 3:1, often onset years after headaches began; triggers — sleep loss, stress, menstruation, foods, bright light, motion; exam usually normal between attacks; MRI if atypical, progressive or focal signs; differentials — Ménière disease (hearing loss, tinnitus, fullness), BPPV (seconds, positional), vestibular neuritis (single prolonged attack), TIA/posterior circulation stroke, vestibular schwannoma, PPPD; acute attack — rest in dark, antiemetic (prochlorperazine, metoclopramide), analgesic/NSAID, triptan if headache; prevention when frequent — lifestyle, propranolol, amitriptyline, topiramate, flunarizine, venlafaxine; vestibular rehabilitation helps; limited trial evidence.",
age: "Adults (peak 20–50 years; women more than men); also children (benign paroxysmal vertigo of childhood is a precursor)", specs: ["neuro","ent"],
keywords: ["vestibular migraine","migrainous vertigo","migraine associated vertigo","migraine dizziness","dizzy with headache","recurrent vertigo attacks","vertiginous migraine","basilar migraine dizziness","migraine with vertigo"],
related: ["headache-adult","vertigo-adult","vertigo-child","dizziness-approach","meniere-disease","vestibular-neuritis","motion-sickness","vestibular-schwannoma","tinnitus","headache-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Repeated attacks of vertigo or dizziness lasting minutes to days, in someone with a history of migraine, with headache, light or sound sensitivity or aura in at least half the attacks, is vestibular migraine — the commonest cause of recurrent spontaneous vertigo in adults; check for hearing loss (Ménière), positional brief spins (BPPV) and stroke signs, then treat attacks with an antiemetic and analgesic, and prevent frequent attacks with lifestyle measures, a migraine preventive and vestibular exercises.${r(1,2)}</p>
<div class="glance">
<div><h4>Attacks</h4><p>5 min–72 h.</p></div>
<div><h4>History</h4><p>Migraine.</p></div>
<div><h4>Features</h4><p>Headache, photophobia.</p></div>
<div><h4>Exclude</h4><p>Stroke, Ménière.</p></div>
<div><h4>Attack</h4><p>Antiemetic, NSAID.</p></div>
<div><h4>Prevent</h4><p>Propranolol etc.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, recurrent dizziness with headache is often labelled "BP" or "weakness"; ask about past migraine, menstrual and sleep triggers, examine for stroke signs, treat at the BHU or district hospital with antiemetic and analgesic, start ${dr("propranolol")} or ${dr("amitriptyline")} for frequent attacks, and refer to ENT/neurology at JDWNRH if hearing loss, focal signs or atypical course ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 1% of adults; women about three times more than men; vertigo often begins years after the first headaches, sometimes after menopause (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thought to involve migraine mechanisms (cortical spreading depression, trigeminovascular activation, neuropeptides) acting on vestibular nuclei and inner ear; shared brainstem pathways explain motion sensitivity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ICHD-3 recognises only definite vestibular migraine; the Bárány Society also defines probable vestibular migraine, which covers many patients treated in clinics.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Spontaneous or positional vertigo, head-motion intolerance, visually induced dizziness; 5 minutes to 72 hours.</li><li>Headache, photophobia, phonophobia or visual aura in at least half the attacks (headache may be absent in some).</li><li>Triggers: sleep loss, stress, menstruation, missed meals, bright light, travel.</li><li>Mild aural fullness or tinnitus can occur, but progressive hearing loss suggests Ménière disease.</li><li>Examination usually normal between attacks; nystagmus may appear during attacks.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Ménière disease", "Fluctuating low-frequency hearing loss, tinnitus, fullness; attacks 20 min–12 h"],["BPPV", "Seconds of vertigo with head position; Dix–Hallpike positive"],["Vestibular neuritis", "Single prolonged attack over days"],["Posterior circulation TIA/stroke", "Older, vascular risk, diplopia, dysarthria, ataxia — urgent"],["Vestibular schwannoma", "Progressive unilateral hearing loss"],["PPPD", "Chronic daily dizziness for 3 months or more"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis: careful history, neurological and ear examination, Dix–Hallpike, HINTS in acute continuous vertigo.</li><li>Audiometry if any hearing symptoms.</li><li>MRI brain with internal auditory meatus views if focal signs, progressive or asymmetrical hearing loss, or atypical features.</li><li>Headache diary with dizziness episodes.</li></ul>
` },

{ id: "staging", title: "Vestibular migraine tool", html: `
<p>Enter attack details: the tool checks the consensus criteria and flags warning features.</p>
<div class="calc" data-calc="vestmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain the diagnosis; identify and reduce triggers (regular sleep and meals, hydration, stress management, limit caffeine).${r(1,2)}</li><li>Acute: rest in a dark quiet room; antiemetic such as ${dr("metoclopramide")} or prochlorperazine; ${dr("paracetamol")} or ${dr("ibuprofen")}; a triptan if headache is prominent (avoid with vascular disease).</li><li>Prevention if attacks are frequent or disabling: ${dr("propranolol")}, ${dr("amitriptyline")}, topiramate, flunarizine or venlafaxine — choose by comorbidity; review after 2–3 months.</li><li>Vestibular rehabilitation exercises for motion sensitivity and chronic dizziness.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antiemetics for attacks (limit metoclopramide to short courses — extrapyramidal effects); avoid long-term vestibular sedatives (prochlorperazine, cinnarizine) which slow compensation; propranolol avoided in asthma; amitriptyline helps sleep but causes drowsiness.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: benign paroxysmal vertigo of childhood is an early form; reassure, treat like migraine.</li><li>Pregnancy: attacks may change; prefer non-drug measures, paracetamol and metoclopramide.</li><li>Older adults: new vertigo needs vascular causes excluded first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["First-ever acute vertigo, age 65, hypertension", "Treat as possible stroke — HINTS, urgent imaging"],["Dizzy attacks plus fluctuating hearing loss", "Audiometry; consider Ménière or overlap"],["Daily constant dizziness for months", "Consider PPPD, medication overuse; vestibular rehabilitation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, anxiety and avoidance, persistent postural-perceptual dizziness, medication overuse headache, missed work.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Diary review at 2–3 months after starting a preventive; reassess diagnosis if hearing loss or neurological signs develop.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent vertigo attacks", [F.s("History, neuro and ear exam"), F.a, F.d("Focal signs or new vascular-risk vertigo?"), F.b([["Yes", F.e("Urgent stroke work-up")], ["No", F.e("Migraine history + features: treat as vestibular migraine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling every dizziness 'vertigo – give betahistine'", "Misses migraine and stroke", "Take a timing and trigger history"],["Long-term prochlorperazine", "Delays compensation; side effects", "Short courses only"],["Not asking about past headaches", "Diagnosis missed", "Ask about migraine since youth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Duration of vestibular migraine attacks?", "5 minutes to 72 hours.")}
${qa("Intern/MO", "Which feature points to Ménière instead?", "Fluctuating hearing loss with tinnitus and aural fullness.")}
${qa("Specialist", "How many episodes for definite VM?", "At least 5, with migrainous features in at least half.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lempert T et al. Vestibular migraine: diagnostic criteria. J Vestib Res 2012 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23142830/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ICHD-3 appendix A1.6.6 Vestibular migraine (via search summary). <a href="https://ichd-3.org/appendix/a1-migraine/a1-6-episodic-syndromes-that-may-be-associated-with-migraine/a1-6-6-vestibular-migraine/" target="_blank" rel="noopener">ICHD-3</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria", "<span class='warn'>Search summary</span>", "Bárány/ICHD-3"],["Epidemiology, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vestmcalc"]], "qc")}
` }
]
});
