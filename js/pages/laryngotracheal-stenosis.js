/* Laryngotracheal / subglottic stenosis — post-intubation/tracheostomy, GPA, relapsing polychondritis, amyloid, trauma,
   idiopathic (women); progressive dyspnoea and stridor often misdiagnosed as asthma; Myer–Cotton grade; endoscopic dilation,
   open reconstruction, tracheostomy.
   NEW page (batch N-75, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Laryngotracheal Stenosis (Born HL; Full Review Jul 2025): narrowing of supraglottis, glottis,
     subglottis and/or proximal trachea; congenital or acquired; GPA, relapsing polychondritis, amyloidosis; iatrogenic after
     tracheostomy or prolonged intubation; trauma; idiopathic subglottic stenosis mainly in White women; recurrent croup in a child →
     suspect stenosis; grading by level and % narrowing (length matters); dyspnoea, stridor, cough, dysphonia, odynophagia; mild may
     be asymptomatic; assess distress (tracheal tug, retractions) — emergency tracheostomy if severe; ANCA, ANA; endoscopy mainstay
     with biopsy; PFTs, peak expiratory flow to monitor iSGS; CT before reconstruction; often misdiagnosed as asthma — progressive,
     no response to bronchodilators, steroids may transiently help; treatment — treat systemic disease; adjunct inhaled/oral
     steroids, co-trimoxazole, nebulised saline, antireflux; mitomycin/steroid injection at surgery; office steroid injections and
     balloon dilation; endoscopic dilation/laser/cryotherapy mainstay; open resection/reconstruction definitive; tracheostomy if
     uncorrectable.
   - Pasick LJ, Anis MM, Rosow DE. An updated review of subglottic stenosis: etiology, evaluation, and management. Curr Pulmonol Rep
     2022;11(2):29–38 (PMC8892813): iatrogenic LTS ~1 in 200,000 adults/yr, half subglottic; iatrogenic ~55% of LTS; iSGS 98.5%
     female, mean age 50, incidence ~1:400,000; ~57% of prolonged intubations sustain acute laryngeal injury, more with ETT > 7.0;
     cuff-pressure ischaemia mechanism; GPA onset < 20 y higher SGS rate; iSGS median 36 months to diagnosis, 42% delayed by asthma
     misdiagnosis; Myer–Cotton I 0–50%, II 51–70%, III 71–99%, IV no lumen; CT 100% sens/spec in one study; PEF monitors iSGS
     (sens 84.4%, spec 82.0%); EDI = FEV1/PEF; endoscopic laser ± dilation for grade I, some II, mild III, < 1.5 cm; open surgery
     for II–IV or > 1.5 cm; iSGS recurrence ~40% open vs up to 80% endoscopic, median 8 months; NoAAC 479 iSGS — 80% managed
     endoscopically, tracheotomy 3%; serial in-office steroid injection — ~75% avoided return to theatre. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "laryngotracheal-stenosis",
title: "Laryngotracheal and subglottic stenosis",
subtitle: "Slowly worsening breathlessness and noisy breathing weeks to months after intubation or tracheostomy — or in a middle-aged woman labelled 'asthma' that never responds to inhalers; scope the airway",
age: "Adults (also children after neonatal intubation)", specs: ["ent", "resp", "picu", "nicu"],
keywords: ["laryngotracheal stenosis", "subglottic stenosis", "SGS", "idiopathic subglottic stenosis", "post-intubation stenosis", "tracheal stenosis", "tracheostomy stenosis", "Myer-Cotton grade", "stridor not asthma", "biphasic stridor", "balloon dilation airway", "laryngotracheal reconstruction", "cricotracheal resection", "GPA subglottic", "mitomycin"],
related: ["vocal-fold-paralysis", "croup-child", "vasculitis-adult", "relapsing-polychondritis", "hoarseness-laryngeal", "asthma-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Causes</h4><p>Intubation/tracheostomy (~half), GPA, relapsing polychondritis, trauma, idiopathic (women ~50 y) ${r(1)} ${r(2)}.</p></div>
<div><h4>Clue</h4><p>Progressive exertional dyspnoea, stridor; "asthma" not responding to bronchodilators ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Endoscopy (Myer–Cotton grade), CT, flow-volume/PEF, ANCA ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Endoscopic dilation/laser (short, low grade); open reconstruction; tracheostomy if needed ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any patient with stridor weeks after ICU intubation should be scoped, not given inhalers ${r(1)} ${LB.loc()}. Keep ETT cuff pressure checked in ICU and choose appropriate tube size (≤ 7.0 lowers injury risk in one review) ${r(2)} ${LB.exp("CUFF")}. Airway reconstruction requires referral abroad ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Iatrogenic", "~1 in 200,000 adults/yr; half subglottic " + r(2)],
["Idiopathic SGS", "98.5% female, mean age 50; ~1 in 400,000/yr " + r(2)],
["Delay", "iSGS median 36 months to diagnosis; 42% misdiagnosed as asthma " + r(2)],
["Children", "Recurrent croup → suspect stenosis " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Endotracheal cuff pressure exceeds mucosal perfusion → ischaemia, ulceration, scarring and fibrosis of the cricoid ring (the only complete ring) ${r(2)}. Larger tubes and long intubation raise risk ${r(2)}. Autoimmune disease (GPA, polychondritis) inflames cartilage ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Endoscopic vs open (iSGS)", "Endoscopic repeatable, recurrence up to 80%; open ~40% recurrence, worse voice " + r(2)],
["Adjuncts", "Mitomycin, steroid injection, co-trimoxazole — evidence evolving " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Exertional dyspnoea, stridor (often biphasic), cough, voice change ${r(1)}.</li>
<li>Signs of severity: tracheal tug, suprasternal/subcostal recession ${r(1)}.</li>
<li>History: ICU intubation, tracheostomy, neck trauma, GPA ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Wheeze, variable, responds to inhaler", "Asthma " + P("asthma-adult", "Asthma")],
["Immobile cords", "Bilateral vocal fold paralysis " + P("vocal-fold-paralysis", "VFP")],
["Child, barking cough, recurrent", "Croup vs stenosis " + P("croup-child", "Croup")],
["Saddle nose, renal disease", "GPA " + P("vasculitis-adult", "Vasculitis")],
["Ear/nose cartilage inflammation", "Relapsing polychondritis " + P("relapsing-polychondritis", "Polychondritis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Flexible laryngoscopy/bronchoscopy; rigid endoscopy with biopsy ${r(1)}.</li>
<li>Flow-volume loop; PEF for monitoring (EDI = FEV1/PEF) ${r(2)}.</li>
<li>CT neck/chest (length, cartilage) ${r(1)} ${r(2)}.</li>
<li>ANCA, ANA ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Myer–Cotton grade and plan", html: `<div class="calc" data-calc="myercotton"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Severe distress:</b> emergency airway/tracheostomy ${r(1)}.</li>
<li><b>Treat cause:</b> immunosuppression for GPA ${r(1)}.</li>
<li><b>Endoscopic:</b> laser/cold knife + balloon dilation, steroid/mitomycin — grade I, some II, mild III, &lt; 1.5 cm ${r(2)}.</li>
<li><b>Open:</b> resection/reconstruction for higher grade or longer stenosis ${r(2)}.</li>
<li><b>Adjuncts:</b> inhaled steroid, co-trimoxazole, saline nebs, ${dr("omeprazole")} if reflux ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("omeprazole"), "Reflux contributing " + r(1)],
["Co-trimoxazole", "Adjunct (esp. iSGS, GPA) " + r(1)],
[dr("dexamethasone"), "Temporary relief / peri-procedure " + LB.exp("STER")],
["Mitomycin C (topical)", "At surgery " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Neonates/infants:</b> after NICU intubation; recurrent "croup" ${r(1)} ${P("croup-child", "Croup")}.</li>
<li><b>Women ~50:</b> idiopathic SGS ${r(2)}.</li>
<li><b>Young GPA:</b> higher SGS rate ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8 weeks after 12-day ICU stay, stridor", "Scope; dilate " + r(1)],
["Woman, 48, 'asthma' 3 years, PEF falling", "Flow loop, endoscopy " + r(2)],
["Grade III, 2 cm long", "Open reconstruction " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Restenosis — median 8 months in iSGS ${r(2)}.</li><li>Tracheostomy dependence; death from obstruction reported ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Home PEF diary and periodic endoscopy ${r(1)} ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Progressive dyspnoea/stridor", [F.d("Severe distress?"), F.a, F.b([["Yes", F.s("Secure airway")], ["No", F.s("Endoscopy, flow loop, ANCA")]]), F.a, F.d("Grade / length"), F.a, F.b([["I–mild III, < 1.5 cm", F.s("Endoscopic")], ["Higher / longer", F.s("Open surgery")]]), F.a, F.e("PEF surveillance")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as asthma for years", "Delay, near-obstruction", "Flow loop, scope " + r(2)],
["Ignoring stridor after extubation", "Missed stenosis", "ENT review " + r(1)],
["Large tube, unchecked cuff", "Causes stenosis", "Monitor cuff " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of acquired subglottic stenosis?", "Prolonged intubation/tracheostomy.")}
${qa("Intern/MO", "Who gets idiopathic SGS?", "Women, mean age ~50.")}
${qa("Registrar", "Myer–Cotton grade II?", "51–70% obstruction.")}
${qa("Specialist", "Simple test to monitor iSGS?", "Peak expiratory flow.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Laryngotracheal stenosis. Born HL. Jul 2025. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/laryngeal-disorders/laryngotracheal-stenosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Pasick LJ, Anis MM, Rosow DE. An updated review of subglottic stenosis: etiology, evaluation, and management. Curr Pulmonol Rep 2022;11(2):29–38. <a href="https://europepmc.org/article/PMC/PMC8892813" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck laryngotracheal stenosis", "<span class='pass'>Read</span>", "Jul 2025"],
["Pasick 2022 review", "<span class='pass'>Read</span>", "Grades, outcomes"],
["Cuff check practice, steroid dosing", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
