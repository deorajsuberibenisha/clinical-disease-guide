/* Nonallergic rhinitis — vasomotor (idiopathic), drug-induced/rhinitis medicamentosa, gustatory, hormonal/pregnancy, NARES,
   occupational, senile, atrophic; chronic runny/blocked nose without an allergen; nasal steroid, azelastine, ipratropium.
   NEW page (batch N-75, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Nonallergic Rhinitis (Fried MP; Full Review Jun 2025): acute (usually viral; also strep, pneumococcal,
     staph); chronic — prolonged subacute, rarely syphilis, TB, leishmaniasis, blastomycosis, histoplasmosis, leprosy; rhinoscleroma
     (Klebsiella rhinoscleromatis), rhinosporidiosis (bleeding polyps); atrophic — mucosal atrophy, crusts, foul odour, anosmia,
     enlarged cavities, epistaxis; associated with age, GPA, excessive surgery; vasomotor — commonest subtype, intermittent vascular
     engorgement → watery rhinorrhoea, sneezing; triggers temperature, pressure, humidity, cold dry air; mucosa bright red to purple;
     TRPV1 neurogenic mechanism, substance P, CGRP; parasympathetic overactivity; diagnosis clinical, no identifiable allergen;
     acute — analgesics, second-generation antihistamines (cetirizine, fexofenadine) preferred, decongestant ≤ 3 days, cromolyn,
     azelastine, olopatadine; persistent → biopsy to exclude cancer; atrophic — irrigation, topical mupirocin, oestrogens, vitamins
     A and D, surgical narrowing; vasomotor — humidified air, ipratropium for rhinorrhoea, mometasone 2 sprays twice daily, azelastine/
     olopatadine 1 spray twice daily; avoid topical decongestants (rebound after 3 days → rhinitis medicamentosa); LTRAs (montelukast)
     not to be used.
   - Scarupa MD, Kaliner MA. Nonallergic rhinitis, with a focus on vasomotor rhinitis. World Allergy Organ J 2009;2(3):20–25
     (PMC3650992): US practice survey 43% allergic, 23% NAR, 34% mixed; adult onset 30–60 y; 58–71% female; 9 subtypes (drug-induced,
     gustatory, hormonal incl. pregnancy, infectious, NARES, occupational, senile, atrophic, VMR); rhinitis of pregnancy 20–30% of
     pregnancies, esp. third trimester; mimics — acromegaly, hypothyroidism, Sjögren, SLE, relapsing polychondritis, EGPA, GPA, CF,
     Kartagener; VMR phenotypes congestion-predominant, rhinorrhoea-predominant, mixed; fluticasone 200 and 400 μg effective vs
     placebo; azelastine effective incl. congestion, onset 15–30 min; fluticasone + azelastine further 40% symptom reduction.
   - Yum HY, Ha EK, Shin YH, Han MY. Prevalence, comorbidities, diagnosis, and treatment of nonallergic rhinitis: real-world comparison
     with allergic rhinitis. Clin Exp Pediatr 2021;64(8):373–383 (PMC8342874): paediatric NAR prevalence 0.7–50% (median 10.1%);
     NAR proportion highest under 2 years and falls with age while AR rises; local allergic rhinitis in a median 44% of children
     labelled NAR; NARES requires > 20% nasal eosinophils, 13–33% of adult NAR; gustatory rhinitis peaks 20–60 y (capsaicin);
     traffic-related air pollution linked to rhinitis; intranasal steroid effective in NAR ≥ 12 y regardless of eosinophilia. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "nonallergic-rhinitis",
title: "Nonallergic rhinitis (vasomotor, drug-induced, pregnancy, atrophic)",
subtitle: "A runny or blocked nose for weeks with no allergy found — triggered by cold air, smells, spicy food, pregnancy or decongestant overuse; nasal steroid, azelastine or ipratropium help",
age: "Adults (often 30–60 y, more women); also infants and children", specs: ["ent", "medicine", "obg"],
keywords: ["nonallergic rhinitis", "vasomotor rhinitis", "idiopathic rhinitis", "rhinitis medicamentosa", "decongestant rebound", "gustatory rhinitis", "rhinitis of pregnancy", "NARES", "atrophic rhinitis", "ozaena", "senile rhinitis", "occupational rhinitis", "runny nose cold air", "ipratropium nasal", "azelastine"],
related: ["allergic-rhinitis", "rhinosinusitis-adult", "epistaxis-adult", "nasal-septum-disorders", "osa-adult", "adenoid-snoring-child"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Chronic watery rhinorrhoea, post-nasal drip, congestion; triggers cold/dry air, smells, temperature; little itch ${r(1)}.</p></div>
<div><h4>Types</h4><p>Vasomotor (commonest), drug-induced, gustatory, pregnancy/hormonal, NARES, occupational, senile, atrophic ${r(1)} ${r(2)}.</p></div>
<div><h4>Diagnosis</h4><p>Clinical — no identifiable allergen; skin prick/IgE negative ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Avoid triggers, saline, nasal steroid, azelastine; ipratropium for drip; stop decongestant sprays ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cold dry winter air, wood-smoke and chilli-rich food (ema datshi) are common triggers ${LB.loc()}. Over-the-counter oxymetazoline/xylometazoline sprays are widely used — ask, and stop them if used > 3 days ${r(1)}. Fluticasone nasal spray and cetirizine are the usual options ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Share of rhinitis", "US practices: 43% allergic, 23% nonallergic, 34% mixed " + r(2)],
["Onset", "Adult, 30–60 y; 58–71% female " + r(2)],
["Children", "NAR proportion highest under 2 years, falls with age " + r(3)],
["Pregnancy", "Rhinitis of pregnancy in 20–30%, mostly third trimester " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Sensory nerves (TRPV1 channels) respond to cold, irritants and odours, releasing substance P and CGRP → vasodilatation and leak; parasympathetic overactivity drives watery rhinorrhoea ${r(1)}. Decongestant overuse makes vessels unresponsive → rebound congestion (rhinitis medicamentosa) ${r(1)}. Atrophic rhinitis: mucosa becomes squamous and thin with crusts and odour ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Montelukast", "Merck: should not be used in NAR " + r(1)],
["NARES vs other NAR", "Steroid works regardless of eosinophilia in trials " + r(3)],
["'NAR' in children", "Many have local allergic rhinitis (median 44%) " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Watery rhinorrhoea, post-nasal drip, congestion; sneezing and itch less than allergy ${r(1)}.</li>
<li>Mucosa bright red to purple, turgid ${r(1)}.</li>
<li>Gustatory: rhinorrhoea while eating spicy food ${r(2)} ${r(3)}.</li>
<li>Atrophic: crusts, foul smell (patient may not notice — anosmia), epistaxis ${r(1)}.</li>
<li>Rhinitis medicamentosa: blocked nose despite (because of) daily decongestant spray ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Itch, sneeze, seasonal, atopy", "Allergic rhinitis " + P("allergic-rhinitis", "Allergic rhinitis")],
["Purulent discharge, facial pain", "Rhinosinusitis " + P("rhinosinusitis-adult", "Rhinosinusitis")],
["Unilateral block, bleeding", "Tumour/polyp — endoscopy " + r(1)],
["Crusting, septal perforation", "GPA, TB, leprosy " + P("nasal-septum-disorders", "Septum")],
["Clear fluid after head injury", "CSF rhinorrhoea " + LB.exp("CSF")],
["Fixed block", "Deviated septum " + P("nasal-septum-disorders", "Septum")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Usually none ${r(1)}.</li>
<li>Skin prick/specific IgE to exclude allergy ${r(3)}.</li>
<li>Nasal smear eosinophils (NARES > 20%) ${r(3)}.</li>
<li>Endoscopy ± biopsy if unilateral or persistent ${r(1)}.</li>
<li>TFTs if suspected hypothyroidism ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Rhinitis type and treatment selector", html: `<div class="calc" data-calc="narselect"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Avoid triggers; humidify air; saline irrigation ${r(1)}.</li>
<li>Rhinorrhoea-predominant: ${dr("ipratropium")} nasal ${r(1)}.</li>
<li>Congestion/mixed: ${dr("fluticasone_nasal")} and/or azelastine (combination better) ${r(2)}.</li>
<li>Rhinitis medicamentosa: stop ${dr("oxymetazoline")}; nasal steroid bridge ${r(1)} ${LB.exp("RM")}.</li>
<li>Atrophic: irrigation, ${dr("mupirocin")}, surgery ${r(1)}.</li>
<li>Not montelukast ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose"], [
[dr("fluticasone_nasal"), "Per BNF; mometasone 2 sprays twice daily (Merck) " + r(1)],
["Azelastine", "1 spray twice daily " + r(1)],
[dr("ipratropium"), "Nasal, for rhinorrhoea " + r(1)],
[dr("cetirizine"), "Second-generation, acute " + r(1)],
[dr("oxymetazoline"), "Max 3 days " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> saline, nasal steroid ${r(2)} ${LB.exp("PREG")}.</li>
<li><b>Infants:</b> NAR common; check adenoids, reflux ${r(3)} ${P("adenoid-snoring-child", "Adenoids")}.</li>
<li><b>Elderly:</b> senile rhinitis — ipratropium; avoid first-generation antihistamines (falls, dementia) ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Using xylometazoline daily for 2 years", "Rhinitis medicamentosa — stop, steroid spray " + r(1)],
["Runny nose with every meal", "Gustatory — ipratropium before meals " + r(2) + " " + LB.exp("GUST")],
["Foul crusts, elderly", "Atrophic rhinitis — irrigation " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Sleep disturbance, sinusitis ${LB.exp("COMP")}.</li><li>Atrophic: severe epistaxis ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review 4–6 weeks after treatment trial ${LB.exp("FU")}.</li><li>Persistent unilateral symptoms → ENT endoscopy ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Chronic rhinitis", [F.d("Allergy features / positive tests?"), F.a, F.b([["Yes", F.s("Allergic rhinitis")], ["No", F.s("Nonallergic")]]), F.a, F.d("Decongestant overuse?"), F.a, F.s("Stop it; steroid"), F.a, F.d("Drip vs block"), F.a, F.b([["Drip", F.s("Ipratropium")], ["Block", F.s("Steroid ± azelastine")]]), F.a, F.e("Unilateral/persistent → ENT")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Decongestant for weeks", "Rhinitis medicamentosa", "≤ 3 days " + r(1)],
["Montelukast", "No benefit, psychiatric effects", "Avoid " + r(1)],
["Missing unilateral tumour", "Delayed cancer", "Endoscopy " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest nonallergic rhinitis?", "Vasomotor (idiopathic) rhinitis.")}
${qa("Intern/MO", "Max days of decongestant spray?", "3 days.")}
${qa("Registrar", "Best for watery rhinorrhoea?", "Ipratropium nasal spray.")}
${qa("Specialist", "NARES definition?", "Nonallergic rhinitis with > 20% nasal eosinophils.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Nonallergic rhinitis. Fried MP. Jun 2025. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/nose-and-paranasal-sinus-disorders/nonallergic-rhinitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Scarupa MD, Kaliner MA. Nonallergic rhinitis, with a focus on vasomotor rhinitis: clinical importance, differential diagnosis, and effective treatment recommendations. World Allergy Organ J 2009;2(3):20–25. <a href="https://europepmc.org/article/PMC/PMC3650992" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Yum HY, Ha EK, Shin YH, Han MY. Prevalence, comorbidities, diagnosis, and treatment of nonallergic rhinitis: real-world comparison with allergic rhinitis. Clin Exp Pediatr 2021;64(8):373–383. <a href="https://europepmc.org/article/PMC/PMC8342874" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck nonallergic rhinitis", "<span class='pass'>Read</span>", "Jun 2025"],
["Scarupa 2009, Yum 2021", "<span class='pass'>Read</span>", "Adult, child"],
["Withdrawal plan, pregnancy, gustatory dosing", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
