/* Laryngeal cancer — squamous cell carcinoma of supraglottis, glottis, subglottis; hoarseness > 2–3 weeks rule; stage-based treatment;
   voice and swallowing rehabilitation; follow-up.
   NEW page (batch N-73, 6 Dec 2026, session f75a768b). Complements hoarseness-laryngeal (symptom approach).
   Sources read directly 6 Dec 2026:
   - Merck Manual Professional — Laryngeal Cancer (Schiff; Full Review Sept 2024): 90% SCC; risk — smoking (> 95% smoke; 15 pack-years
     → 30-fold), alcohol, low SES, male (4×), > 60; presentation — 49% localised, 28% regional nodes, 16% distant, 7% unstaged; nodes
     commoner in supraglottic/subglottic (glottis has scant lymphatics); distant — lung, liver; sites — glottis and supraglottis
     common, subglottis 1%; verrucous variant glottic, better survival; supraglottic → dysphagia, airway obstruction, otalgia, neck
     mass, late hoarseness; glottic → early hoarseness; subglottic → airway obstruction, late hoarseness; hoarseness > 2–3 weeks →
     larynx examined by head and neck specialist; flexible laryngoscopy; operative endoscopy + biopsy with evaluation for synchronous
     second primary (up to 10%); contrast neck CT, chest X-ray/CT, PET; AJCC 8 TNM with separate N for HPV-related; treatment — T1–T2
     surgery or RT; T3 RT ± chemo; T4 surgery (often + RT ± chemo) or chemoRT for some minimally invasive T4; supraglottic early RT or
     partial laryngectomy/laser; neck always treated in supraglottic; glottic early laser excision or RT (similar cure, preserve voice);
     cord fixation → chemoRT; extralaryngeal extension/cartilage invasion → laryngectomy; subglottic early RT; total laryngectomy for
     salvage; rehabilitation — swallowing problems after chemoRT (dilation, therapy, gastrostomy); voice after laryngectomy —
     oesophageal speech, tracheo-oesophageal puncture valve (aspiration caution), electrolarynx; 5-year relative survival 61% overall,
     early glottic 85–95%, regional nodes 48%, distant 34%.
   - Korean Society of Thyroid-Head and Neck Surgery Guideline Task Force (Ahn SH, Hong HJ, Kwon SY, et al.). Guidelines for the
     surgical management of laryngeal cancer. Clin Exp Otorhinolaryngol 2017;10(1):1–43 (PMC5327593, Europe PMC): MDT decision-making
     (Rec 1); elective neck dissection not routine in T1–T2 N0 glottic, consider in T3–T4 N0 (levels II–IV) (Rec 15); elective
     ipsilateral neck dissection in supraglottic, contralateral if T3/T4, midline, N+ (Rec 19); stop smoking from diagnosis (Rec 25);
     follow > 5 years, every 1–3 months year 1, 2–6 months year 2 (Rec 27); thyroid function after neck RT or thyroid removal twice
     yearly for 5 years then annually (Rec 29). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "laryngeal-cancer",
title: "Laryngeal Cancer",
subtitle: "Any hoarseness lasting more than 2–3 weeks in a smoker needs a look at the larynx — glottic cancer found early is cured in 85–95% with laser or radiotherapy and the voice is kept",
age: "Adults (mostly men > 60, smokers)", specs: ["ent", "onc", "surg"],
keywords: ["laryngeal cancer", "larynx cancer", "throat cancer", "vocal cord cancer", "glottic cancer", "supraglottic cancer", "subglottic cancer", "squamous cell carcinoma larynx", "laryngectomy", "total laryngectomy", "tracheoesophageal puncture", "voice prosthesis", "electrolarynx", "oesophageal speech", "laryngeal preservation", "hoarseness smoker"],
related: ["hoarseness-laryngeal", "oropharyngeal-cancer", "oral-cancer", "lymphnode-adult", "oral-mucositis", "substance-use-adult", "thyroid-adult", "palliative-care"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Sept 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Hoarseness &gt; 2–3 weeks, especially smoker/drinker; dysphagia, ear pain, neck lump, stridor ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Flexible laryngoscopy → operative endoscopy and biopsy; CT neck, chest imaging ± PET ${r(1)}.</p></div>
<div><h4>Treat</h4><p>T1–T2: laser/surgery or radiotherapy. T3: chemoradiation. T4 with cartilage/extralaryngeal spread: laryngectomy + adjuvant ${r(1)}.</p></div>
<div><h4>Outcome</h4><p>5-year survival 61% overall; early glottic 85–95% ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Flexible laryngoscopy and biopsy are done by ENT at JDWNRH; radiotherapy is not available in Bhutan, so most patients are referred to India under the government referral scheme ${LB.loc()}. Do not keep treating chronic hoarseness with antibiotics and steroids — refer for laryngoscopy after 2–3 weeks ${r(1)} ${P("hoarseness-laryngeal", "Hoarseness")}. Tobacco (including chewing) and alcohol are the key risks; support quitting from the day of diagnosis ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Histology", "90% squamous cell carcinoma; verrucous variant better prognosis " + r(1)],
["Risks", "> 95% smoke (15 pack-years → 30×), alcohol, male, > 60, low SES " + r(1)],
["Sites", "Glottis and supraglottis common; subglottis 1% " + r(1)],
["Stage at diagnosis", "Localised 49%, regional nodes 28%, distant 16% " + r(1)],
["Second primary", "Synchronous up to 10% " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Tobacco and alcohol cause field change in the upper aerodigestive mucosa, from leukoplakia/dysplasia to invasive SCC. The glottis has few lymphatics, so glottic cancers stay local and cause early hoarseness; the supraglottis has rich lymphatics, so nodes appear early and both sides of the neck may be involved; subglottic tumours obstruct the airway ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Early glottic: laser vs RT", "Similar cure; choice by site, patient and centre " + r(1)],
["T3", "Merck: RT ± chemo (larynx preservation); surgery for salvage " + r(1)],
["Elective neck dissection", "Not routine T1–T2 N0 glottic; consider T3–T4 N0; consider in supraglottic " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Site", "Typical symptoms"], [
["Glottic", "Early hoarseness " + r(1)],
["Supraglottic", "Dysphagia, odynophagia, referred ear pain, neck mass; hoarseness late " + r(1)],
["Subglottic", "Stridor/airway obstruction; hoarseness late " + r(1)]
])}
<p>Also weight loss, haemoptysis, cough. Examine neck nodes and the oral cavity/pharynx ${r(1)}.</p>` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Bilateral nodules, voice user", "Vocal nodules " + P("hoarseness-laryngeal", "Hoarseness")],
["Hoarse after thyroid/chest surgery", "Recurrent laryngeal nerve palsy " + P("hoarseness-laryngeal", "Hoarseness")],
["White patch on cord", "Leukoplakia/dysplasia — biopsy " + r(2)],
["Chronic cough, granuloma", "TB larynx, reflux " + LB.exp("TB LARYNX")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Flexible fibreoptic laryngoscopy (or mirror) ${r(1)}.</li>
<li>Operative endoscopy, biopsy, panendoscopy for second primaries ${r(1)}.</li>
<li>Contrast CT neck (cartilage, nodes), chest X-ray or CT, PET often ${r(1)}.</li>
<li>Baseline TSH before neck RT ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Laryngeal cancer pathway", html: `<div class="calc" data-calc="larynxplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>MDT</b> decision with patient information on surgery, RT and chemo ${r(2)}.</li>
<li><b>Glottic T1–T2:</b> transoral laser excision or RT; voice usually preserved ${r(1)}.</li>
<li><b>Supraglottic T1–T2:</b> RT or partial (laser/open) laryngectomy; treat the neck ${r(1)} ${r(2)}.</li>
<li><b>Subglottic:</b> RT mainstay for early; chemoRT advanced ${r(1)}.</li>
<li><b>T3 (fixed cord):</b> chemoradiation (larynx preservation) ${r(1)}.</li>
<li><b>T4 / cartilage destruction / extralaryngeal:</b> total laryngectomy + neck dissection, then RT ± chemo ${r(1)}.</li>
<li><b>Recurrence after RT:</b> salvage (often total) laryngectomy ${r(1)}.</li>
<li><b>Airway:</b> stridor may need tracheostomy ${LB.exp("TRACHY")}.</li>
<li>Stop smoking from diagnosis ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Cisplatin (with RT)", "Chemoradiation, specialist " + LB.exp("CISPLATIN")],
[dr("morphine"), "Pain, palliative " + P("palliative-care", "Palliative")],
[dr("thyroxine"), "Post-RT hypothyroidism " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Laryngectomy patients:</b> neck breathers — oxygen and resuscitation via the stoma, not the mouth ${LB.exp("STOMA")}.</li>
<li><b>Elderly/frail:</b> RT or palliative care ${P("palliative-care", "Palliative care")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["62-year-old smoker, hoarse 4 weeks", "Laryngoscopy referral " + r(1)],
["T1a glottic SCC", "Laser or RT " + r(1)],
["Fixed cord, no cartilage invasion", "ChemoRT " + r(1)],
["Thyroid cartilage destroyed, neck nodes", "Total laryngectomy + neck dissection + adjuvant " + r(1)],
["Stridor in clinic", "Airway first — ENT/anaesthesia " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Airway obstruction, aspiration ${r(1)}.</li><li>After chemoRT: dysphagia, strictures, gastrostomy need; hypothyroidism ${r(1)} ${r(2)}.</li><li>After laryngectomy: loss of natural voice, aspiration via TEP valve ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Every 1–3 months year 1, 2–6 months year 2; at least 5 years ${r(2)}.</li><li>TSH twice yearly for 5 years after neck RT, then annually ${r(2)}.</li><li>Voice rehabilitation: oesophageal speech, TEP valve, electrolarynx ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hoarseness > 2–3 weeks", [F.s("Laryngoscopy"), F.a, F.d("Lesion?"), F.a, F.b([["Yes", F.s("Endoscopy + biopsy, CT, chest")], ["No", F.s("Treat other cause")]]), F.a, F.d("Early (T1–T2)?"), F.a, F.b([["Yes", F.s("Laser/surgery or RT")], ["No", F.s("ChemoRT or laryngectomy + adjuvant")]]), F.a, F.e("Rehab + 5-year follow-up")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics for hoarseness", "Delayed diagnosis", "Scope at 2–3 weeks " + r(1)],
["Ignoring referred otalgia", "Supraglottic cancer missed", "Examine larynx " + r(1)],
["Forgetting TSH after RT", "Missed hypothyroidism", "Twice-yearly TSH " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "When should hoarseness be referred for laryngoscopy?", "If it lasts more than 2–3 weeks.")}
${qa("Intern/MO", "Which site gives early hoarseness?", "Glottis (vocal cords).")}
${qa("Registrar", "Treatment of early glottic cancer?", "Transoral laser excision or radiotherapy.")}
${qa("Specialist", "Three voice options after total laryngectomy?", "Oesophageal speech, tracheo-oesophageal puncture valve, electrolarynx.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Laryngeal Cancer. Schiff BA. Sept 2024. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/tumors-of-the-head-and-neck/laryngeal-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Korean Society of Thyroid-Head and Neck Surgery Guideline Task Force; Ahn SH, Hong HJ, Kwon SY, et al. Guidelines for the surgical management of laryngeal cancer. Clin Exp Otorhinolaryngol 2017;10(1):1–43. <a href="https://europepmc.org/article/PMC/PMC5327593" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck laryngeal cancer", "<span class='pass'>Read</span>", "Sept 2024"],
["Korean guideline 2017", "<span class='pass'>Read</span>", "Recs 1, 15, 19, 25, 27, 29"],
["AJCC T definitions, chemo regimen", "<span class='warn'>Open</span>", "Not reproduced"]
])}` }
]
});
})();
