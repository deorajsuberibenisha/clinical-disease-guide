/* Tooth wear (erosion, attrition, abrasion, abfraction) and dentine hypersensitivity — BEWE screening and risk-based management,
   diagnosis by exclusion, desensitising treatment.
   NEW page (batch N-72, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026 (Europe PMC open-access full text):
   - Liu XX, Tenenbaum HC, Wilder RS, Quock R. Pathogenesis, diagnosis and management of dentin hypersensitivity: an evidence-based
     overview for dental practitioners. BMC Oral Health 2020;20:220 (PMC7409672): DHS = short sharp pain from exposed dentine to
     non-noxious thermal, evaporative, tactile, osmotic or chemical stimuli, not attributable to other defects; prevalence 1–98%
     (definitions vary); causes — attrition, erosion, corrosion, abrasion, abfraction, gingival recession, periodontal disease and its
     treatment, aggressive brushing, ageing; hydrodynamic theory (Brännström) + odontoblast signalling; diagnosis of exclusion —
     transient pain that stops when stimulus removed; lingering pain = pulpitis; exclude caries, cracked tooth (bite on cotton roll /
     Tooth Slooth, transillumination), fractures, defective restorations; explorer/air stimulus reproduces pain; radiographs to exclude
     other causes; management — hygiene education (soft brush, non-abrasive paste, vertical sweeping), limit acidic food/drinks
     (vinegar, fruit, juices, soft drinks), brush before rather than after acidic intake; remove predisposing factors (bruxism →
     occlusal guard; tongue studs; overbrushing); treat GERD, bulimia; desensitising agents — home toothpastes/mouthwashes,
     in-office varnishes, gels, resin sealers, glass ionomer, adhesives, lasers; potassium evidence weak (placebo); strontium, fluoride,
     oxalate, arginine/calcium occlude tubules; restorations or root-coverage surgery for defects; start with non-invasive, cheap,
     reversible options; severe DHS > 6 months may become a chronic/neuropathic pain problem.
   - Bartlett D, Ganss C, Lussi A. Basic Erosive Wear Examination (BEWE): a new scoring system for scientific and clinical needs. Clin
     Oral Investig 2008;12(Suppl 1):S65–S68 (PMC2238785): scores 0 none, 1 initial loss of surface texture, 2 distinct defect < 50%
     surface, 3 ≥ 50% (dentine often in 2–3); highest score per sextant, sum (max 18); risk — ≤ 2 none (routine, repeat 3 years);
     3–8 low (hygiene/diet advice, repeat 2 years); 9–13 medium (identify cause, fluoride, avoid restorations, monitor with casts/
     photos, repeat 6–12 months); ≥ 14 high (same + consider restorations if severe progression; 6–12 months); cut-offs experience-based.
   - Aránguiz V, Lara JS, Marró ML, O'Toole S, Ramírez V, Bartlett D. Recommendations and guidelines for dentists using the basic erosive
     wear examination index (BEWE). Br Dent J 2020;228:153–157 (PMC7718147): use at every new examination with the BPE; clean teeth,
     score buccal, occlusal/incisal, palatal/lingual per sextant; exclude third molars; restorations > 50% not scored; over 20 years a
     score of 1 is normal; key distinction 2 vs 3; cupping ≤ 0.5 mm = 1, ≥ 0.5 mm = 2; not for monitoring progression; children —
     same method, deciduous teeth wear faster, repeat 6–12 months if high risk; distinguish recession notch from wear. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tooth-wear-sensitivity",
title: "Tooth Wear and Sensitive Teeth (Dentine Hypersensitivity)",
subtitle: "Short sharp pain with cold, sweet or brushing that stops at once is exposed dentine — first exclude caries and cracks; then soft brushing, less acid, desensitising toothpaste; score wear with BEWE and find the cause (acid drinks, reflux, vomiting, grinding)",
age: "Adolescents and adults; children (erosion)", specs: ["dental", "gi", "psych"],
keywords: ["tooth wear", "dental erosion", "erosive tooth wear", "attrition", "abrasion", "abfraction", "sensitive teeth", "dentine hypersensitivity", "dentin hypersensitivity", "cold sensitivity tooth", "BEWE", "basic erosive wear examination", "desensitising toothpaste", "fluoride varnish sensitivity", "gingival recession", "soft drinks teeth", "bulimia teeth", "reflux teeth"],
related: ["bruxism", "dental-caries", "gum-disease", "toothache", "gerd-adult", "eating-disorders", "fluoride-dental-child", "dental-appliances-dentures", "tmj-joint-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "2020",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Sensitivity</h4><p>Short sharp pain to cold, air, sweet, touch that stops when the stimulus stops ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>Lingering pain (pulpitis), caries, cracked tooth (pain on release of bite), broken fillings ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Soft brush, gentle technique, less acid, desensitising (fluoride/strontium/arginine) toothpaste; in-office varnish ${r(1)}.</p></div>
<div><h4>Wear</h4><p>BEWE per sextant; sum ≥ 9 → find cause, fluoride, monitor; ≥ 14 high risk ${r(2)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Common causes seen locally include aggressive brushing with hard brushes or charcoal powders, acidic soft drinks, reflux and grinding ${LB.loc()}. Fluoride toothpaste (1000–1500 ppm) is the cheapest desensitiser and protector; fluoride varnish is available in dental units ${LB.loc()} ${P("fluoride-dental-child", "Fluoride")}. Repeated vomiting (pregnancy, eating disorders, alcohol) — advise rinsing with water, not brushing straight after ${LB.exp("RINSE AFTER VOMIT")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Cause"], [
["Erosion", "Acid — dietary (fruit, juices, soft drinks, vinegar) or gastric (reflux, bulimia) " + r(1)],
["Attrition", "Tooth-to-tooth contact — bruxism " + r(1) + " " + P("bruxism", "Bruxism")],
["Abrasion", "Foreign objects — overbrushing, abrasive pastes, tongue studs " + r(1)],
["Abfraction", "Cervical notches attributed to flexure under load " + r(1)],
["Recession", "Exposes root dentine — periodontitis and its treatment, ageing " + r(1)]
])}
<p>Prevalence of dentine hypersensitivity ranges 1–98% depending on definition ${r(1)}. In adults over 20 some wear (BEWE 1) is normal ${r(3)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>Once enamel or cementum is lost, open dentinal tubules connect the mouth to the pulp. Stimuli move tubular fluid (hydrodynamic theory of Brännström), activating pulpal nerve endings; odontoblasts with TRP channels may also transduce stimuli. Acid softens surfaces, so brushing straight after acid exposure accelerates wear ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Potassium toothpastes", "Well-designed trials do not show benefit beyond placebo " + r(1)],
["BEWE thresholds", "Experience-based; not for monitoring progression " + r(2) + " " + r(3)],
["Restoring worn teeth", "Avoid early; consider in severe progression " + r(2)],
["Laser", "Reported effective; mechanism and long-term benefit unclear " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Sharp brief pain with cold drinks, air, sweet/sour food, brushing ${r(1)}.</li>
<li>Exposed cervical dentine, recession, shallow cervical grooves ${r(1)}.</li>
<li>Erosion: frosted/glassy surface, cupped cusps, palatal enamel loss (reflux, vomiting), shortened incisors ${r(3)}.</li>
<li>Attrition: flat shiny facets matching opposing teeth ${P("bruxism", "Bruxism")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Pain lingers > a few seconds", "Pulpitis " + P("toothache", "Toothache")],
["Visible cavity, food impaction", "Caries " + P("dental-caries", "Caries")],
["Sharp pain on releasing bite", "Cracked tooth " + r(1)],
["Pain after new filling", "Post-restoration sensitivity, high filling " + r(1)],
["Several upper back teeth, worse bending", "Sinusitis " + LB.exp("SINUS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Probe/air blast reproduces short pain at exposed dentine ${r(1)}.</li>
<li>Bite test (cotton roll), transillumination for cracks ${r(1)}.</li>
<li>Radiographs to exclude caries, fractures, defective restorations ${r(1)}.</li>
<li>BEWE score at every new examination ${r(3)}.</li>
<li>Diet diary, reflux and eating disorder screen if erosion ${r(1)} ${P("gerd-adult", "GERD")}.</li>
</ul>
` },

{ id: "staging", title: "BEWE score and sensitivity plan", html: `<div class="calc" data-calc="bewe"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Educate:</b> soft brush, non-abrasive fluoride paste, gentle vertical sweeping; brush before acidic food/drinks, not after ${r(1)}.</li>
<li><b>Remove causes:</b> limit acidic drinks; treat reflux/bulimia; occlusal guard for bruxism; remove tongue studs ${r(1)}.</li>
<li><b>Desensitise (home):</b> toothpaste with stannous/sodium fluoride, strontium, arginine-calcium or oxalate; apply and spit, don't rinse ${r(1)} ${LB.exp("USE TECHNIQUE")}.</li>
<li><b>In office:</b> fluoride varnish, oxalate or glutaraldehyde agents, resin sealers, glass ionomer, laser ${r(1)}.</li>
<li><b>Defects:</b> composite/GIC restoration, crowns; root coverage graft for recession ${r(1)}.</li>
<li><b>Wear monitoring:</b> BEWE risk levels with casts/photos ${r(2)}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines and agents", html: `${tbl(["Agent", "Use"], [
["Fluoride toothpaste / varnish", "Occludes tubules; protects against erosion " + r(1) + " " + r(2)],
["Strontium, arginine-calcium, oxalate", "Tubule occlusion " + r(1)],
["Potassium nitrate paste", "Weak evidence " + r(1)],
["Omeprazole etc.", "If reflux erosion " + P("gerd-adult", "GERD")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> deciduous teeth wear faster; repeat BEWE 6–12-monthly if high risk ${r(3)}.</li>
<li><b>Pregnancy with vomiting:</b> rinse, delay brushing ${LB.exp("RINSE AFTER VOMIT")}.</li>
<li><b>After periodontal treatment:</b> expect sensitivity; plan desensitising care ${r(1)}.</li>
<li><b>Eating disorders:</b> palatal erosion may be the first sign ${P("eating-disorders", "Eating disorders")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Cold sensitivity, recession, hard brush", "Technique, soft brush, desensitising paste " + r(1)],
["Lingering pain for minutes after cold", "Pulpitis — not DHS " + r(1)],
["Teen, 2 L cola/day, BEWE sum 11", "Diet change, fluoride, monitor 6–12 months " + r(2)],
["Palatal erosion of upper incisors, thin young woman", "Screen for bulimia " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Progressive tooth loss of structure, pulp exposure, aesthetic and bite problems ${r(2)}.</li><li>Chronic dental pain if DHS persists > 6 months ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review desensitising response after weeks ${LB.exp("FU")}.</li><li>BEWE repeat interval by risk: 3 y / 2 y / 6–12 months ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sensitive tooth", [F.s("Pain with cold/sweet/brushing"), F.a, F.d("Pain lingers after stimulus?"), F.a, F.b([["Yes", F.s("Pulpitis/caries — dental treatment")], ["No", F.s("Exclude crack, broken filling")]]), F.a, F.d("Exposed dentine reproduces pain?"), F.a, F.b([["Yes", F.s("DHS: hygiene, diet, desensitise")], ["No", F.s("Re-examine, X-ray")]]), F.a, F.e("Score BEWE; manage by risk")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling pulpitis 'sensitivity'", "Missed infection", "Ask if pain lingers " + r(1)],
["Brushing right after acid", "More wear", "Brush before " + r(1)],
["Restoring early erosion without cause control", "Failure", "Fix cause first " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Key feature distinguishing DHS from pulpitis?", "DHS pain stops when the stimulus is removed; pulpitis pain lingers.")}
${qa("Intern/MO", "BEWE score 2?", "Distinct defect with hard tissue loss < 50% of the surface.")}
${qa("Registrar", "BEWE cumulative score for medium risk?", "9–13.")}
${qa("Specialist", "Theory explaining DHS?", "Hydrodynamic theory — fluid movement in open tubules stimulates pulpal nerves (Brännström).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Liu XX, Tenenbaum HC, Wilder RS, Quock R. Pathogenesis, diagnosis and management of dentin hypersensitivity: an evidence-based overview for dental practitioners. BMC Oral Health 2020;20:220. <a href="https://europepmc.org/article/PMC/PMC7409672" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Bartlett D, Ganss C, Lussi A. Basic Erosive Wear Examination (BEWE): a new scoring system for scientific and clinical needs. Clin Oral Investig 2008;12(Suppl 1):S65–S68. <a href="https://europepmc.org/article/PMC/PMC2238785" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Aránguiz V, Lara JS, Marró ML, O'Toole S, Ramírez V, Bartlett D. Recommendations and guidelines for dentists using the basic erosive wear examination index (BEWE). Br Dent J 2020;228:153–157. <a href="https://europepmc.org/article/PMC/PMC7718147" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Liu 2020 DHS review", "<span class='pass'>Read</span>", "Full"],
["BEWE 2008 + 2020", "<span class='pass'>Read</span>", "Tables"],
["Vomiting rinse advice, paste technique", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
