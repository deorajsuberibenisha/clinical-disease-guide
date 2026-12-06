/* Drug-induced ototoxicity — aminoglycosides (incl. amikacin/streptomycin for TB), platinum chemotherapy, loop diuretics, high-dose
   salicylate, quinine, vancomycin, macrolides; MT-RNR1 m.1555A>G; prevention by monitoring hearing and levels.
   NEW page (batch N-74, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Drug-Induced Ototoxicity (Hamiter M; Full Review Oct 2025, updated Sept 2026): risk factors — dose,
     duration, renal failure, infusion rate, lifetime dose, co-administered ototoxics, genetic susceptibility; no ototoxic topical
     drops with perforated drum; streptomycin mainly vestibular (oscillopsia, difficulty walking in dark), hearing loss with 1 g/day
     > 1 week after latent 7–10 days; neomycin most cochleotoxic (not for wound/cavity irrigation); kanamycin and amikacin close to
     neomycin — profound permanent loss sparing balance; gentamicin mainly vestibular, tobramycin mainly cochlear; vancomycin esp. with
     renal impairment; MT-RNR1 variants predispose; azithromycin rarely; viomycin; cisplatin/carboplatin — tinnitus, bilateral
     permanent SNHL, immediate or months later; IV ethacrynic acid/furosemide in renal failure on aminoglycosides; aspirin ~2 g/day →
     reversible loss and tinnitus; quinine temporary loss; prevention — avoid ototoxic antibiotics in pregnancy (fetal labyrinth),
     avoid in older adults/pre-existing loss if alternatives, lowest effective dose, peak and trough levels, baseline and serial
     hearing tests (symptoms unreliable), extra care with renal impairment and combinations, avoid aminoglycosides in known mtDNA
     variant carriers; no specific treatment — stop drug if possible.
   - McDermott JH, Mahaveer A, James RA, Booth N, et al. Rapid point-of-care genotyping to avoid aminoglycoside-induced ototoxicity in
     neonatal intensive care. JAMA Pediatr 2022;176(5):486–492 (PMC8938898): m.1555A>G in MT-RNR1 (described 1993, maternal
     inheritance) lets aminoglycosides bind ribosome; UK prevalence ~0.2%; CPIC and MHRA advise avoiding aminoglycosides in carriers
     unless infection severity outweighs risk — cephalosporin regimen alternative; POCT buccal swab genotype in 26 min, sensitivity and
     specificity 100% in validation; time to antibiotics unchanged; 3 carriers avoided gentamicin; UK first-line neonatal regimen
     benzylpenicillin + gentamicin.
   - Modongo C, Pasipanodya JG, Zetola NM, Williams SM, Sirugo G, Gumbo T. Amikacin concentrations predictive of ototoxicity in
     multidrug-resistant tuberculosis patients. Antimicrob Agents Chemother 2015;59(10):6337–6343 (PMC4576092; abstract read):
     28 MDR-TB patients, Botswana; cumulative days of therapy and cumulative AUC predicted audiometry-confirmed ototoxicity, not peak or
     trough; probability rose sharply after 6 months to near maximum at 9 months. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ototoxicity",
title: "Drug-induced ototoxicity",
subtitle: "Hearing loss, tinnitus or imbalance caused by medicines — aminoglycosides (including injectable TB drugs), cisplatin, loop diuretics, high-dose aspirin; prevent by testing hearing and drug levels",
age: "All ages (neonates to elderly)", specs: ["ent", "medicine", "id", "onc", "nicu"],
keywords: ["ototoxicity", "drug-induced hearing loss", "aminoglycoside ototoxicity", "gentamicin vestibulotoxicity", "amikacin hearing loss", "streptomycin", "kanamycin", "MDR-TB hearing", "cisplatin hearing loss", "carboplatin", "furosemide ototoxicity", "aspirin tinnitus", "quinine", "vancomycin", "MT-RNR1", "m.1555A>G", "oscillopsia", "audiometry monitoring"],
related: ["hearing-loss", "tinnitus", "tb-adult", "neosepsis-child", "chemo-symptoms", "vertigo-adult", "eardrum-perforation-barotrauma"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Sept 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Culprits</h4><p>Aminoglycosides, cisplatin/carboplatin, IV loop diuretics, aspirin ~2 g/day, quinine, vancomycin, rarely azithromycin ${r(1)}.</p></div>
<div><h4>Risk</h4><p>Dose, duration, renal failure, combinations, lifetime dose, genetic variant (MT-RNR1) ${r(1)} ${r(2)}.</p></div>
<div><h4>Prevent</h4><p>Baseline and serial audiometry — symptoms unreliable; monitor levels; lowest dose ${r(1)}.</p></div>
<div><h4>Treat</h4><p>No specific treatment; stop or switch the drug if possible ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Gentamicin is first-line for neonatal and childhood sepsis in Bhutan ${P("neosepsis-child", "Neonatal sepsis")} ${LB.loc()}. Patients on long injectable MDR-TB regimens and cisplatin should have baseline and monthly audiometry where possible ${r(1)} ${r(3)} ${LB.loc()}. Never prescribe aminoglycoside ear drops with a perforated drum ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Drug", "Main effect"], [
["Streptomycin", "Vestibular > cochlear; oscillopsia " + r(1)],
["Neomycin", "Most cochleotoxic " + r(1)],
["Amikacin, kanamycin", "Profound permanent hearing loss, balance spared " + r(1)],
["Gentamicin / tobramycin", "Mainly vestibular / mainly cochlear " + r(1)],
["Cisplatin, carboplatin", "Bilateral permanent SNHL, tinnitus " + r(1)],
["Aspirin, quinine", "Usually reversible " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Ototoxic drugs damage cochlear hair cells (hearing loss, high frequencies first) and/or vestibular hair cells (imbalance, oscillopsia) ${r(1)}. The mitochondrial m.1555A&gt;G variant makes the human 12S ribosomal RNA resemble the bacterial ribosome, so aminoglycosides bind — even a single dose can cause deafness in carriers ${r(2)} ${LB.exp("SINGLE")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Amikacin monitoring", "WHO peak/trough vs cumulative AUC and duration (Modongo) " + r(3)],
["Pre-treatment genotyping", "CPIC/MHRA advise avoiding aminoglycosides in carriers; rapid POCT feasible in UK NICU " + r(2)],
["Pregnancy", "Avoid ototoxic antibiotics — fetal labyrinth " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Bilateral high-frequency SNHL; tinnitus ${r(1)}.</li>
<li>Imbalance, worse in dark; oscillopsia (vision bounces with each step) ${r(1)}.</li>
<li>Streptomycin: loss after latent 7–10 days ${r(1)}.</li>
<li>Cisplatin: immediately or months after treatment ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Unilateral loss", "Vestibular schwannoma " + P("vestibular-schwannoma", "VS")],
["Episodic vertigo", "Ménière " + P("vertigo-adult", "Vertigo")],
["Age-related symmetric loss", "Presbycusis " + P("hearing-loss", "Hearing loss")],
["Meningitis history", "Post-meningitic deafness " + LB.exp("MEN")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Baseline and serial pure-tone audiometry (high-frequency if available) ${r(1)}.</li>
<li>Drug levels (aminoglycosides, vancomycin); renal function ${r(1)}.</li>
<li>Vestibular testing if imbalance ${LB.exp("VEST")}.</li>
<li>MT-RNR1 m.1555A&gt;G where available, family history of aminoglycoside deafness ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Ototoxicity risk and monitoring planner", html: `<div class="calc" data-calc="ototoxrisk"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop or switch drug if possible ${r(1)}.</li>
<li>Carriers of m.1555A&gt;G: cephalosporin-based regimen ${dr("cefotaxime")} instead of gentamicin ${r(2)}.</li>
<li>Hearing aids, cochlear implant; vestibular rehabilitation ${LB.exp("REHAB")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("vancomycin"), "Ototoxic especially in renal impairment " + r(1)],
[dr("azithromycin"), "Rare hearing loss " + r(1)],
["Gentamicin, amikacin", "Monitor levels, hearing " + r(1)],
[dr("cefotaxime"), "Alternative if m.1555A>G " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Neonates:</b> gentamicin common; genotype if possible ${r(2)}.</li>
<li><b>Pregnancy:</b> avoid ototoxic antibiotics ${r(1)}.</li>
<li><b>Elderly, renal failure:</b> avoid if alternatives ${r(1)}.</li>
<li><b>MDR-TB:</b> risk rises sharply after 6 months of amikacin ${r(3)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child on cisplatin, new tinnitus", "Audiogram, oncology dose review " + r(1)],
["Mother deafened by gentamicin; newborn needs antibiotics", "Avoid aminoglycoside; cephalosporin " + r(2)],
["MDR-TB month 7 amikacin", "Audiometry; switch to all-oral regimen " + r(3) + " " + LB.exp("TB")]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Permanent deafness, chronic imbalance ${r(1)}.</li><li>Speech/language delay in children ${LB.exp("SPEECH")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Audiometry during and after treatment (cisplatin loss can be delayed months) ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Starting an ototoxic drug", [F.s("Baseline audiogram, renal function"), F.a, F.d("Known MT-RNR1 / family AG deafness?"), F.a, F.b([["Yes", F.s("Avoid aminoglycoside")], ["No", F.s("Lowest dose, levels")]]), F.a, F.s("Serial audiometry"), F.a, F.e("Change → stop/switch")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for symptoms", "Loss already established", "Serial audiograms " + r(1)],
["Gentamicin + furosemide in renal failure", "Profound loss", "Avoid combination " + r(1)],
["Neomycin drops on perforation", "Inner-ear damage", "Quinolone drops " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which antibiotic is most cochleotoxic?", "Neomycin.")}
${qa("Intern/MO", "Streptomycin mainly damages?", "Vestibular system.")}
${qa("Registrar", "Genetic variant predisposing to aminoglycoside deafness?", "MT-RNR1 m.1555A>G (maternally inherited).")}
${qa("Specialist", "Best predictor of amikacin ototoxicity in MDR-TB (Modongo)?", "Cumulative days of therapy and cumulative AUC, not peak/trough.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Drug-induced ototoxicity. Hamiter M. Oct 2025 (updated Sept 2026). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/drug-induced-ototoxicity" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">McDermott JH, Mahaveer A, James RA, Booth N, et al. Rapid point-of-care genotyping to avoid aminoglycoside-induced ototoxicity in neonatal intensive care. JAMA Pediatr 2022;176(5):486–492. <a href="https://europepmc.org/article/PMC/PMC8938898" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-3">Modongo C, Pasipanodya JG, Zetola NM, Williams SM, Sirugo G, Gumbo T. Amikacin concentrations predictive of ototoxicity in multidrug-resistant tuberculosis patients. Antimicrob Agents Chemother 2015;59(10):6337–6343. <a href="https://europepmc.org/article/PMC/PMC4576092" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck ototoxicity", "<span class='pass'>Read</span>", "Sept 2026"],
["McDermott 2022 (full), Modongo 2015 (abstract)", "<span class='pass'>Read</span>", "Genetics, MDR-TB"],
["Single-dose risk, rehab, TB regimen switch", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
