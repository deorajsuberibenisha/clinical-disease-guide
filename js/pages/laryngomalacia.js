/* Laryngomalacia — commonest cause of congenital (inspiratory) stridor; mild/moderate/severe spectrum by feeding and SpO2;
   feeding modification and acid suppression; supraglottoplasty for severe disease.
   NEW page (batch N-75, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Landry AM, Thompson DM. Laryngomalacia: disease presentation, spectrum, and management. Int J Pediatr 2012;2012:753526
     (PMC3299329): commonest cause of neonatal stridor (45–75% of congenital stridor); inspiratory stridor worse with feeding,
     crying, supine position, agitation; begins at birth or first weeks, peaks 6–8 months, resolves 12–24 months; usually diagnosed
     in first 4 months; feeding symptoms — regurgitation, emesis, cough, choking, slow feeds; diagnosis by awake flexible
     laryngoscopy — inspiratory supraglottic collapse (arytenoid prolapse, short aryepiglottic folds, omega epiglottis);
     mild ~40% (stridor, occasional feeding symptoms, SpO2 98–100%; 70% uneventful; resting SpO2 ≤ 96% or worsening reflux predicts
     progression); moderate up to 40% (frequent cough, choking, regurgitation, cyanosis with feeds; mean SpO2 96%; feeding
     modification — pacing, thickening, upright — plus acid suppression; 72% resolved by 12 months; up to 28% become severe; SpO2
     ≤ 91% predicts surgery); severe ~20% (recurrent cyanosis, apnoeic pauses, aspiration, failure to thrive, retractions, pectus;
     mean SpO2 86%; risk of pulmonary hypertension, cor pulmonale) → supraglottoplasty; reflux in 65–100%; author uses ranitidine
     3 mg/kg three times daily, sometimes PPI by day; acid suppression ~9 months; neurological disease 20–45%; synchronous airway
     lesions 7.5–64%; congenital heart disease ~10% (34% of these need surgery); syndromes 8–20% (40% in severe surgical group;
     Down syndrome commonest; 22q11.2); supraglottoplasty success ~94%; revision or tracheotomy 19–45% depending on comorbidity;
     tracheotomy rarely needed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "laryngomalacia",
title: "Laryngomalacia (floppy voice box in infants)",
subtitle: "A noisy, squeaky breath-in that starts in the first weeks, worse when feeding, crying or lying flat — most babies outgrow it by 1–2 years; poor feeding, blue spells or low oxygen need ENT",
age: "Newborns and infants (0–24 months)", specs: ["paeds", "ent", "neo", "nicu"],
keywords: ["laryngomalacia", "congenital stridor", "infant stridor", "noisy breathing baby", "inspiratory stridor infant", "floppy larynx", "omega epiglottis", "supraglottoplasty", "aryepiglottoplasty", "feeding difficulty stridor", "reflux laryngomalacia", "squeaky breathing newborn"],
related: ["croup-child", "laryngotracheal-stenosis", "vocal-fold-paralysis", "apnoea-child", "ftt-child", "down-child", "chd-child"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2012",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Inspiratory stridor from birth/first weeks, worse feeding, crying, supine; peaks 6–8 months ${r(1)}.</p></div>
<div><h4>Most</h4><p>Mild (SpO2 98–100%, feeds well) — reassure, follow up; resolves by 12–24 months ${r(1)}.</p></div>
<div><h4>Warning</h4><p>Cyanosis, apnoea, aspiration, faltering growth, SpO2 ≤ 91% → ENT/surgery ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Paced upright thickened feeds, acid suppression; supraglottoplasty if severe (~94% success) ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Plot weight every visit on the growth chart — faltering weight is the key reason to refer ${P("growth-monitoring", "Growth monitoring")} ${LB.loc()}. Ranitidine is no longer widely available; omeprazole is the usual acid suppressant ${LB.exp("RANITIDINE")}. Paediatric flexible laryngoscopy is available at JDWNRH ENT ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Frequency", "45–75% of congenital stridor " + r(1)],
["Course", "Onset first weeks, peak 6–8 m, resolves 12–24 m " + r(1)],
["Severity at presentation", "Mild ~40%, moderate up to 40%, severe ~20% " + r(1)],
["Reflux", "65–100% " + r(1)],
["Associations", "Neurological 20–45%, CHD ~10%, syndromes 8–20%, second airway lesion 7.5–64% " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Supraglottic tissues (arytenoids, aryepiglottic folds, epiglottis) collapse inward on inspiration — often short aryepiglottic folds and an omega-shaped epiglottis ${r(1)}. Reflux causes supraglottic oedema that worsens collapse; neuromuscular immaturity may contribute ${r(1)} ${LB.exp("TONE")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Routine acid suppression", "Used for feeding symptoms; evidence mainly observational " + r(1)],
["Airway endoscopy for second lesion", "Higher yield in severe/surgical cases " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>High-pitched inspiratory stridor; better prone, worse supine/crying/feeding ${r(1)}.</li>
<li>Feeding: regurgitation, cough, choking, slow feeds ${r(1)}.</li>
<li>Severe: cyanosis, apnoeic pauses, retractions, pectus excavatum, faltering growth ${r(1)}.</li>
<li>Normal cry (hoarse cry suggests cord lesion) ${LB.exp("CRY")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Weak/hoarse cry, biphasic stridor", "Vocal cord paralysis " + P("vocal-fold-paralysis", "VFP")],
["Biphasic stridor, NICU intubation", "Subglottic stenosis " + P("laryngotracheal-stenosis", "SGS")],
["Fever, barking cough, older infant", "Croup " + P("croup-child", "Croup")],
["Expiratory noise, wheeze", "Tracheomalacia, vascular ring " + LB.exp("TM")],
["Stridor in first weeks + cutaneous haemangioma", "Subglottic haemangioma " + LB.exp("HAEM")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical diagnosis; confirm by awake flexible laryngoscopy ${r(1)}.</li>
<li>Pulse oximetry (resting and feeding); weight trend ${r(1)}.</li>
<li>Severe: microlaryngoscopy/bronchoscopy (second lesions), echo if CHD suspected, swallow study ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Laryngomalacia severity (Landry–Thompson)", html: `<div class="calc" data-calc="lmseverity"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Mild:</b> reassure; follow growth; review if worse ${r(1)}.</li>
<li><b>Moderate:</b> paced feeds, thickened milk, upright feeding; acid suppression (${dr("omeprazole")}; author used ranitidine 3 mg/kg TDS) for ~9 months ${r(1)}.</li>
<li><b>Severe:</b> supraglottoplasty; tracheotomy rarely (failures, multiple comorbidities) ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("omeprazole"), "Acid suppression for reflux/feeding symptoms " + r(1) + " " + LB.exp("PPI DOSE")],
["Ranitidine", "3 mg/kg TDS in source; limited availability " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Down syndrome, 22q11.2:</b> more severe obstruction ${r(1)} ${P("down-child", "Down syndrome")}.</li>
<li><b>CHD:</b> 34% need surgery ${r(1)} ${P("chd-child", "CHD")}.</li>
<li><b>Neurological disease:</b> higher failure rates ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-week-old, noisy breathing, gaining weight, SpO2 99%", "Mild — reassure, review " + r(1)],
["4-month-old, chokes on feeds, weight falling", "Moderate–severe — ENT, feeding therapy, PPI " + r(1)],
["Blue spells, SpO2 86%", "Severe — admit, supraglottoplasty " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Aspiration, faltering growth ${r(1)}.</li><li>Chronic hypoxia → pulmonary hypertension, cor pulmonale ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Weight and symptom review monthly in moderate disease ${LB.exp("FU")}.</li><li>Expect resolution by 12–24 months ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Infant inspiratory stridor", [F.s("Feeding, growth, SpO2"), F.a, F.d("Red flags?"), F.a, F.b([["No", F.s("Mild — reassure")], ["Yes", F.s("ENT laryngoscopy")]]), F.a, F.d("Moderate vs severe"), F.a, F.b([["Moderate", F.s("Feeds + PPI")], ["Severe", F.s("Supraglottoplasty")]]), F.a, F.e("Resolves 12–24 m")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling every noisy baby 'mild'", "Missed severe disease", "Check SpO2, weight " + r(1)],
["Ignoring hoarse cry", "Missed cord palsy", "Laryngoscopy " + LB.exp("CRY")],
["Antibiotics/croup steroids", "No benefit", "Correct diagnosis " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of congenital stridor?", "Laryngomalacia.")}
${qa("Intern/MO", "When does it usually resolve?", "12–24 months.")}
${qa("Registrar", "Resting SpO2 predicting surgery in moderate disease?", "≤ 91%.")}
${qa("Specialist", "Supraglottoplasty success rate?", "About 94%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Landry AM, Thompson DM. Laryngomalacia: disease presentation, spectrum, and management. Int J Pediatr 2012;2012:753526. <a href="https://europepmc.org/article/PMC/PMC3299329" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Landry & Thompson 2012 review", "<span class='pass'>Read</span>", "Spectrum, management"],
["No Merck chapter for laryngomalacia", "<span class='warn'>Note</span>", "Single main source"],
["PPI dose, differential lesions, cry", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
