/* Nasal septum disorders (adult) — septal deviation (nasal obstruction, NOSE score, septoplasty) and septal perforation
   (surgery, trauma, nose-picking, cautery, steroid/decongestant sprays, cocaine, GPA, TB, syphilis, leprosy).
   NEW page (batch N-75, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Septal Deviation and Perforation (Fried MP; Full Review Jun 2025): deviation from development or
     trauma, common, often asymptomatic; symptomatic → obstruction, sinusitis (ostial block), epistaxis from drying airflow, worse OSA,
     facial pain, headache, noisy night breathing; flashlight anterior exam may be insufficient; septoplasty — evidence lacking
     (van Egmond 2018 SR); septoplasty may help CPAP success; perforation causes — nasal surgery, repeated trauma/nose picking,
     piercing, toxins (acids, chromium, phosphorus, copper vapour), cocaine, chronic nasal sprays (glucocorticoids, phenylephrine,
     oxymetazoline), transnasal oxygen, TB, syphilis, leprosy, SLE, GPA; crusting, recurrent (sometimes severe) epistaxis, whistling
     with small perforations; anterior rhinoscopy/endoscopy with care, cultures/biopsy, blood tests for rheumatic disease; mupirocin
     ointment and saline reduce crusting; repair with buccal/septal mucosal flaps; silicone septal button reliable.
   - Døsen LK, Haye R. Nasal septal perforation 1981–2005: changes in etiology, gender and size. BMC Ear Nose Throat Disord 2007;7:1
     (PMC1828064): 197 symptomatic perforations (Oslo), mean age ~41; causes — septal resection 29, septo(rhino)plasty 32, trauma 31,
     cautery 19, nose picking 12, nasal steroids 15, decongestant + steroid sprays 11 (all women), unknown 39; nasal steroid as cause
     rose 1996–2005; some perforations within 3 months of starting steroid; warn patients to report crusting/bleeding early; refer
     promptly to ENT.
   - Shukla RH, Nemade SV, Shinde KJ. Comparison of VAS and NOSE score in post-septoplasty patients. World J Otorhinolaryngol Head Neck
     Surg 2020;6(1):53–58 (PMC7221206): NOSE (Stewart 2004) — 5 items (congestion/stuffiness, blockage/obstruction, trouble breathing
     through nose, trouble sleeping, not enough air on exertion), each 0–4, ×5 → 0–100; mean pre-op 73.3 → 37.9 (1 mo) → 17.7 (3 mo);
     ≤ 25 at 3 months regarded as extremely satisfied.
   - Bezerra TF, Stewart MG, Fornazieri MA, et al. Quality of life assessment septoplasty in patients with nasal obstruction.
     Braz J Otorhinolaryngol 2012;78(3):57–62 (PMC9446247): median NOSE 75 → 10 at 3 months after septoplasty; higher pre-op score
     predicted bigger improvement. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "nasal-septum-disorders",
title: "Deviated nasal septum and septal perforation",
subtitle: "A bent septum blocks one side of the nose; a hole in the septum crusts, bleeds and whistles — score the blockage (NOSE), look for the cause of any hole, and refer for septoplasty or repair when needed",
age: "Adolescents and adults", specs: ["ent", "surg"],
keywords: ["deviated nasal septum", "DNS", "septal deviation", "nasal obstruction", "NOSE score", "septoplasty", "septal perforation", "nasal septal perforation", "septal button", "nose picking", "cocaine nose", "nasal steroid perforation", "whistling nose", "crusting nose", "GPA nose", "septal haematoma"],
related: ["nonallergic-rhinitis", "allergic-rhinitis", "rhinosinusitis-adult", "epistaxis-adult", "osa-adult", "vasculitis-adult", "ent-foreignbody"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Deviation</h4><p>Common, often harmless; symptomatic → blockage, sinusitis, nosebleeds, worse sleep apnoea ${r(1)}.</p></div>
<div><h4>Perforation</h4><p>Crusts, bleeding, whistling; causes surgery, trauma, picking, sprays, cocaine, TB, syphilis, leprosy, GPA ${r(1)} ${r(2)}.</p></div>
<div><h4>Measure</h4><p>NOSE score 0–100; septoplasty cohorts start ~75 ${r(3)} ${r(4)}.</p></div>
<div><h4>Treat</h4><p>Septoplasty (evidence mixed); perforation — saline, mupirocin, button or flap repair ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Leprosy and TB remain causes of septal destruction in the region — check skin, nerves and chest ${r(1)} ${LB.loc()}. Septoplasty is done at JDWNRH ENT ${LB.loc()}. Warn patients on long-term nasal steroid (especially with decongestant) to report crusts or bleeding early ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Deviation", "Developmental or traumatic; very common, mostly asymptomatic " + r(1)],
["Perforation causes (Oslo 197)", "Surgery 61, trauma 31, cautery 19, steroid ± decongestant sprays 26, picking 12, unknown 39 " + r(2)],
["Trend", "Spray-related perforations increasing; surgery-related decreasing " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>A deviated septum narrows one airway, causes turbulent drying airflow (crusting, epistaxis) and may block sinus ostia ${r(1)}. Perforation follows loss of the mucoperichondrium on both sides — cartilage loses its blood supply; edges crust and bleed ${r(1)} ${LB.exp("MECH")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Septoplasty", "Merck: evidence of effectiveness lacking; cohort NOSE scores improve markedly " + r(1) + " " + r(3) + " " + r(4)],
["Nasal steroids", "Rare cause of perforation; warn about crusting/bleeding " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Deviation: one-sided blockage, mouth breathing, snoring, facial pain/headache ${r(1)}.</li>
<li>Perforation: crusting, recurrent epistaxis, whistling (small holes) ${r(1)}.</li>
<li>Systemic clues: saddle nose, haemoptysis, haematuria (GPA); skin patches (leprosy) ${LB.exp("SYS")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Bilateral, variable blockage", "Rhinitis " + P("nonallergic-rhinitis", "Nonallergic rhinitis") + " " + P("allergic-rhinitis", "Allergic")],
["Polyps, smell loss", "Chronic rhinosinusitis " + P("rhinosinusitis-adult", "CRS")],
["Child, unilateral foul discharge", "Foreign body " + P("ent-foreignbody", "Foreign body")],
["Perforation + systemic illness", "GPA " + P("vasculitis-adult", "Vasculitis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Anterior rhinoscopy with speculum; nasal endoscopy ${r(1)}.</li>
<li>NOSE score ${r(3)}.</li>
<li>Perforation: biopsy/culture of edge; blood tests (ANCA, syphilis serology, ESR) ${r(1)} ${LB.exp("LABS")}.</li>
<li>CT sinuses if sinus disease suspected ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "NOSE score and perforation work-up", html: `<div class="calc" data-calc="nosescore"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Deviation without symptoms: no treatment ${r(1)}.</li>
<li>Symptomatic: trial of ${dr("fluticasone_nasal")} for coexisting rhinitis, then septoplasty ${r(1)} ${LB.exp("TRIAL")}.</li>
<li>OSA on CPAP with blockage: septoplasty may improve CPAP use ${r(1)} ${P("osa-adult", "OSA")}.</li>
<li>Perforation: stop picking/sprays/cocaine; saline; ${dr("mupirocin")} ointment; silicone button or flap repair ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Saline spray/irrigation", "Crusting " + r(1)],
[dr("mupirocin"), "Ointment to perforation edges " + r(1)],
[dr("fluticasone_nasal"), "Rhinitis; warn re crusting " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> septoplasty usually deferred until growth ends ${LB.exp("PAED")}; acute septal haematoma after trauma needs same-day drainage ${LB.exp("HAEM")}.</li>
<li><b>Women using steroid + decongestant sprays:</b> higher perforation risk in one series ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["NOSE 80, deviation to left, no rhinitis", "Refer for septoplasty " + r(3)],
["Whistling nose, uses nasal steroid 2 years", "Stop spray, saline, ENT " + r(2)],
["Perforation + haematuria", "Urgent ANCA, renal work-up " + P("vasculitis-adult", "GPA")]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Sinusitis, epistaxis ${r(1)}.</li><li>Septoplasty can itself cause perforation ${r(2)}.</li><li>Saddle nose ${LB.exp("SADDLE")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat NOSE 3 months after surgery (≤ 25 = very satisfied) ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Nasal blockage or crusting", [F.s("Rhinoscopy/endoscopy"), F.a, F.d("Perforation?"), F.a, F.b([["Yes", F.s("Cause; biopsy; bloods")], ["No", F.s("NOSE score")]]), F.a, F.d("Rhinitis too?"), F.a, F.s("Steroid trial"), F.a, F.e("Septoplasty / repair")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring perforation cause", "Missed GPA, TB, cancer", "Biopsy, bloods " + r(1)],
["Long-term decongestant + steroid", "Perforation", "Warn " + r(2)],
["Operating on rhinitis alone", "No benefit", "Treat rhinitis first " + LB.exp("TRIAL")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Septal perforation symptoms?", "Crusting, epistaxis, whistling.")}
${qa("Intern/MO", "NOSE score range?", "0–100 (five items scored 0–4, ×5).")}
${qa("Registrar", "Name four infectious/inflammatory causes of perforation.", "TB, syphilis, leprosy, GPA (also SLE).")}
${qa("Specialist", "Reliable non-surgical closure?", "Silicone septal button.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Septal deviation and perforation. Fried MP. Jun 2025. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/nose-and-paranasal-sinus-disorders/septal-deviation-and-perforation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Døsen LK, Haye R. Nasal septal perforation 1981–2005: changes in etiology, gender and size. BMC Ear Nose Throat Disord 2007;7:1. <a href="https://europepmc.org/article/PMC/PMC1828064" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Shukla RH, Nemade SV, Shinde KJ. Comparison of visual analogue scale (VAS) and the Nasal Obstruction Symptom Evaluation (NOSE) score in evaluation of post septoplasty patients. World J Otorhinolaryngol Head Neck Surg 2020;6(1):53–58. <a href="https://europepmc.org/article/PMC/PMC7221206" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-4">Bezerra TF, Stewart MG, Fornazieri MA, Pilan RR, Pinna FdR, Padua FG, Voegels RL. Quality of life assessment septoplasty in patients with nasal obstruction. Braz J Otorhinolaryngol 2012;78(3):57–62. <a href="https://europepmc.org/article/PMC/PMC9446247" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck septal deviation/perforation", "<span class='pass'>Read</span>", "Jun 2025"],
["Døsen 2007, Shukla 2020, Bezerra 2012", "<span class='pass'>Read</span>", "Causes, NOSE"],
["Lab panel, paediatric timing, haematoma", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
