/* Microdeletion syndromes — Prader-Willi, Angelman, Williams and 22q11.2 deletion (DiGeorge/velocardiofacial) syndromes — children and adults.
   NEW page (batch N-47, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   (1) Merck Manual Professional — Microdeletion and Microduplication Syndromes (Powell-Hamilton; Sept 2025): submicroscopic deletions/
   duplications (copy number variants) of contiguous genes; neurodevelopmental, cognitive, behavioural and congenital anomalies with
   variable expressivity; chromosomal deletions usually > 5 Mb (karyotype-visible) vs microdeletions 1–3 Mb (FISH, chromosomal microarray);
   reciprocal duplications similar but milder; mostly sporadic, mildly affected parents may be found on parental testing; Potocki-Lupski
   (17p11.2 dup, ~1/25 000); Williams-Beuren 7q11.23 — distinctive face, intellectual disability with retained verbal skills, sociable
   personality, anxiety and phobias, supravalvular aortic stenosis, transient infant hypercalcaemia, elfin facies; table: Angelman —
   maternal 15q11, seizures, puppet-like ataxia, frequent laughter, hand flapping, severe ID; DiGeorge 22q11.21 — hypoplastic/absent thymus
   and parathyroids, cardiac anomalies, cleft palate, ID, psychiatric problems; Prader-Willi — paternal 15q11, infancy hypotonia, poor
   feeding, growth faltering; childhood/adolescence obesity, hypogonadism, small hands and feet, ID, obsessive-compulsive behaviour;
   Langer-Giedion, Miller-Dieker, Rubinstein-Taybi, Smith-Magenis; postnatal diagnosis suspected clinically, confirmed preferably by
   chromosomal microarray or FISH.
   (2) MedlinePlus Genetics — Prader-Willi syndrome: infancy hypotonia, feeding difficulty, poor growth, delayed development; from childhood
   extreme hunger → hyperphagia, obesity, type 2 diabetes; mild–moderate ID, temper outbursts, stubbornness, skin picking, sleep problems;
   narrow forehead, almond eyes, triangular mouth, short stature, small hands/feet, fair skin/hair (OCA2); underdeveloped genitals, delayed/
   incomplete puberty, infertility; 1/10 000–30 000; ~70% paternal 15q deletion, ~25% maternal uniparental disomy, rare imprinting defects
   or translocation; SNORD116 cluster; mostly not inherited. (3) MedlinePlus — Angelman syndrome: delay noticeable by 6–12 months, severe
   speech impairment, ataxia, seizures, microcephaly, happy excitable demeanour, laughter, hand-flapping, hyperactivity, reduced sleep; fair
   skin, scoliosis; near-normal life expectancy; UBE3A maternal copy active in neurons (imprinting); ~70% maternal deletion, 10–20% UBE3A
   variant, small % paternal UPD; 1/12 000–20 000. (4) MedlinePlus — Williams syndrome: mild–moderate ID, poor visual-spatial skills, good
   spoken language/music/rote memory, outgoing, ADD, anxiety, phobias; broad forehead, periorbital puffiness, flat nasal bridge, full
   cheeks, small chin, dental problems, wide mouth; SVAS, pulmonary and coronary stenosis, hypertension, stiff vessels; anaesthesia risk;
   loose skin, joint problems; infant hypercalcaemia; short stature; hyperacusis; adult obesity/diabetes; 1/7500–18 000; 7q11.23 deletion
   of 25–27 genes incl. ELN. (5) MedlinePlus — 22q11.2 deletion syndrome: heart defects, recurrent infections (immune), distinctive face,
   submucous cleft palate, bifid uvula, nasal speech, breathing and kidney problems, hypocalcaemia (seizures), thrombocytopenia, feeding
   difficulty, hearing loss; developmental, speech delay, learning problems; ADHD, autism; formerly DiGeorge, velocardiofacial, conotruncal
   anomaly face; ~1/4000, under-diagnosed; ~3 Mb, 30–40 genes; TBX1, COMT; autosomal dominant, ~10% inherited.
   Bhutan STG 2024: no section (grep 6 Dec 2026). NEML 2025: calcium gluconate, calcium carbonate, metformin, valproate, levetiracetam
   listed; growth hormone (somatropin) not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "microdeletion-syndromes",
title: "Microdeletion Syndromes: Prader-Willi, Angelman, Williams and 22q11.2 Deletion",
subtitle: "A floppy baby who will not feed and later cannot stop eating; a laughing, flapping child with seizures; a chatty child with a heart murmur; a cleft palate with low calcium — the same chromosome test (microarray or FISH) finds them",
age: "Child + adult", specs: ["paeds", "neo", "endo", "cardio", "psych"],
keywords: ["microdeletion syndrome", "Prader-Willi syndrome", "PWS", "hyperphagia", "floppy infant genetic", "Angelman syndrome", "happy puppet", "UBE3A", "genomic imprinting", "uniparental disomy", "chromosome 15q11", "Williams syndrome", "Williams-Beuren", "elfin facies", "supravalvular aortic stenosis", "infantile hypercalcaemia", "22q11.2 deletion", "DiGeorge syndrome", "velocardiofacial syndrome", "CATCH22", "submucous cleft palate", "neonatal hypocalcaemia seizures", "chromosomal microarray", "FISH test"],
related: ["down-child", "fragile-x-syndrome", "sex-chromosome-disorders", "chd-child", "cleft-child", "epilepsy-child", "adhd-autism-child", "obesity-adult", "growth-monitoring", "puberty-disorders", "hearing-loss", "scoliosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Sep 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Prader-Willi (paternal 15q11)</h4><p>Floppy infant with poor feeding → from childhood insatiable hunger, obesity, small hands/feet, hypogonadism, skin picking, mild–moderate ID ${r(1)} ${r(2)}.</p></div>
<div><h4>Angelman (maternal 15q11)</h4><p>Delay by 6–12 months, almost no speech, jerky "puppet-like" gait, seizures, small head, frequent laughter and hand-flapping ${r(1)} ${r(3)}.</p></div>
<div><h4>Williams (7q11.23)</h4><p>Elfin face, very friendly and talkative but poor visual-spatial skills, supravalvular aortic stenosis, infant hypercalcaemia ${r(1)} ${r(4)}.</p></div>
<div><h4>22q11.2 (DiGeorge)</h4><p>Conotruncal heart defect, cleft/submucous cleft with nasal speech, low calcium (seizures), infections (small thymus), learning and psychiatric problems ${r(1)} ${r(5)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on these syndromes ${r(6)}. Chromosomal microarray and FISH need a referral laboratory abroad ${LB.exp("MICROARRAY ACCESS BHUTAN")}. Local first steps: echo for murmurs, serum calcium in any neonate with a conotruncal heart defect or cleft, feeding support for floppy infants, and growth/weight plotting ${LB.loc()} ${P("chd-child", "CHD")} ${P("cleft-child", "Cleft lip/palate")}. NEML 2025 lists calcium gluconate, ${dr("valproate")}, ${dr("levetiracetam")} and ${dr("metformin")}; growth hormone was not found ${r(7)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Syndrome", "Region", "Frequency", "Key features"], [
["Prader-Willi", "Paternal 15q11 (loss of paternal genes)", "1/10 000–30 000 " + r(2), "Infant hypotonia, poor feeding → hyperphagia, obesity, hypogonadism, small hands/feet, ID, OCD-like behaviour " + r(1)],
["Angelman", "Maternal 15q11 (UBE3A)", "1/12 000–20 000 " + r(3), "Severe ID, absent speech, ataxia, seizures, microcephaly, laughter, hand-flapping " + r(1)],
["Williams", "7q11.23 (incl. ELN)", "1/7500–18 000 " + r(4), "Elfin face, sociable, verbal > visual-spatial skills, SVAS, infant hypercalcaemia " + r(1)],
["22q11.2 deletion", "22q11.2 (~3 Mb, 30–40 genes; TBX1, COMT)", "~1/4000, under-diagnosed " + r(5), "Heart defects, thymic and parathyroid hypoplasia, cleft palate, ID, psychiatric illness " + r(1)]
])}
<p>Microdeletions are 1–3 megabases — too small for a routine karyotype (which sees deletions &gt; ~5 Mb); they are found by FISH or chromosomal microarray ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Loss of a run of neighbouring genes (contiguous gene syndrome) produces a multisystem pattern. On 15q11, <b>genomic imprinting</b> means some genes work only from the father's copy (lost in Prader-Willi: ~70% paternal deletion, ~25% maternal uniparental disomy) and <i>UBE3A</i> works only from the mother's copy in neurons (lost in Angelman: ~70% maternal deletion, 10–20% <i>UBE3A</i> variant, some paternal UPD) ${r(2)} ${r(3)}. In Williams syndrome loss of <i>ELN</i> (elastin) explains arterial stenoses; in 22q11.2 deletion loss of <i>TBX1</i> explains heart, palate, face, hearing and calcium problems, and <i>COMT</i> may add psychiatric risk ${r(4)} ${r(5)}. Reciprocal duplications of the same regions cause similar but milder pictures ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Best test", "Chromosomal microarray or FISH preferred to karyotype " + r(1) + "; Prader-Willi/Angelman by UPD or imprinting defect may need methylation testing " + LB.exp("15Q METHYLATION TEST")],
["Inheritance risk", "Mostly sporadic; ~10% of 22q11.2 inherited; mildly affected parents found on testing " + r(1) + " " + r(5)],
["Naming", "DiGeorge, velocardiofacial and conotruncal anomaly face syndromes are one condition — 22q11.2 deletion syndrome " + r(5)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Prader-Willi syndrome</h4>
<ul>
<li>Infancy: hypotonia, feeding difficulty, poor growth, delayed development ${r(2)}.</li>
<li>Childhood on: extreme hunger, chronic overeating, obesity, type 2 diabetes; short stature; small hands and feet ${r(2)} ${P("obesity-adult", "Obesity")}.</li>
<li>Narrow forehead, almond-shaped eyes, triangular mouth; fair skin and hair in some ${r(2)}.</li>
<li>Underdeveloped genitals, delayed/incomplete puberty, infertility ${r(2)} ${P("puberty-disorders", "Puberty disorders")}.</li>
<li>Mild–moderate ID; temper outbursts, stubbornness, skin picking, obsessive-compulsive behaviour; sleep problems ${r(1)} ${r(2)}.</li>
</ul>
<h4>Angelman syndrome</h4>
<ul>
<li>Delay evident by 6–12 months; severe ID and speech impairment ${r(3)}.</li>
<li>Ataxia ("puppet-like"), seizures, microcephaly, scoliosis ${r(1)} ${r(3)} ${P("epilepsy-child", "Epilepsy")}.</li>
<li>Happy, excitable, frequent laughter, hand-flapping, hyperactivity, needs little sleep ${r(3)}.</li>
</ul>
<h4>Williams syndrome</h4>
<ul>
<li>Broad forehead, periorbital puffiness, flat nasal bridge, full cheeks, small chin, wide mouth, small widely spaced teeth ("elfin") ${r(1)} ${r(4)}.</li>
<li>Supravalvular aortic stenosis; pulmonary and coronary stenosis; hypertension ${r(4)} ${P("chd-child", "CHD")}.</li>
<li>Infant hypercalcaemia; short stature; hyperacusis; loose skin, joint problems ${r(1)} ${r(4)}.</li>
<li>Mild–moderate ID with strong language/music, weak visual-spatial skills; very sociable; ADD, anxiety, phobias ${r(1)} ${r(4)}.</li>
</ul>
<h4>22q11.2 deletion syndrome</h4>
<ul>
<li>Heart defects from birth; recurrent infections (thymic hypoplasia) ${r(1)} ${r(5)}.</li>
<li>Cleft palate or submucous cleft, bifid uvula, nasal speech; feeding problems; hearing loss ${r(5)} ${P("cleft-child", "Cleft palate")} ${P("hearing-loss", "Hearing loss")}.</li>
<li><b>Hypocalcaemia</b> (parathyroid hypoplasia) → seizures; thrombocytopenia; kidney anomalies ${r(1)} ${r(5)}.</li>
<li>Speech and learning delay, ADHD, autism; psychiatric illness later ${r(1)} ${r(5)} ${P("adhd-autism-child", "ADHD/autism")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Picture", "Also consider"], [
["Floppy infant", "Spinal muscular atrophy, congenital myopathy, hypothyroidism, sepsis " + LB.exp("FLOPPY INFANT DIFFERENTIAL") + " " + P("neuromuscular-child", "Neuromuscular disorders")],
["Childhood obesity with ID", "Other genetic obesity syndromes, hypothyroidism " + LB.exp("GENETIC OBESITY DIFFERENTIAL")],
["Severe ID, seizures, absent speech", "Rett syndrome, other epileptic encephalopathies " + LB.exp("ANGELMAN VS RETT")],
["Developmental delay with autistic features", "Fragile X syndrome " + P("fragile-x-syndrome", "Fragile X")],
["Down syndrome features", "Karyotype distinguishes " + P("down-child", "Down syndrome")],
["Neonatal hypocalcaemia", "Maternal vitamin D deficiency, prematurity " + LB.exp("NEONATAL HYPOCALCAEMIA CAUSES")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Chromosomal microarray</b> (preferred) or <b>FISH</b> for the suspected region; routine karyotype usually misses microdeletions ${r(1)}.</li>
<li>Parental testing when a deletion is found ${r(1)}.</li>
<li>22q11.2: serum calcium, FBC (platelets), lymphocyte subsets/immune assessment, echo, renal ultrasound, hearing ${r(5)} ${LB.exp("22Q11 WORKUP LIST")}.</li>
<li>Williams: echo (SVAS), blood pressure, serum calcium ${r(4)} ${LB.exp("WILLIAMS WORKUP LIST")}.</li>
<li>Prader-Willi: growth, weight, glucose (type 2 diabetes) ${r(2)}.</li>
<li>Angelman: EEG for seizures ${LB.exp("EEG ANGELMAN")}.</li>
</ul>
` },

{ id: "staging", title: "Microdeletion pattern matcher", html: `<div class="calc" data-calc="microdelcheck"></div>` },

{ id: "manage", title: "Management", html: `
<p>No treatment corrects the deletion; care is multidisciplinary and targeted to each feature, with genetic counselling for the family ${r(1)} ${LB.exp("MICRODELETION CARE GENERAL")}.</p>
${tbl(["Syndrome", "Priorities"], [
["Prader-Willi", "Infant feeding support; strict food environment (locked food, supervision) and weight control; screen for type 2 diabetes; puberty and growth review; behaviour support " + r(2) + " " + LB.exp("PWS GH AND FOOD SECURITY")],
["Angelman", "Seizure control (" + dr("valproate") + ", " + dr("levetiracetam") + "); communication aids; physiotherapy for ataxia; sleep; scoliosis watch " + r(3) + " " + LB.exp("ANGELMAN ANTISEIZURE CHOICE")],
["Williams", "Cardiology for SVAS and other stenoses; BP monitoring; calcium in infancy; anaesthesia caution; education built on verbal strengths; anxiety support " + r(4)],
["22q11.2", "Cardiac surgery as needed; calcium (calcium gluconate IV for symptomatic hypocalcaemia, oral calcium); infection and immune review; cleft/speech surgery and therapy; hearing; psychiatric follow-up " + r(5) + " " + LB.exp("22Q11 CALCIUM AND LIVE VACCINES")]
])}
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Calcium gluconate / " + dr("calcium_carbonate"), "Hypocalcaemia in 22q11.2 " + LB.exp("CALCIUM DOSING 22Q11")],
[dr("valproate") + " / " + dr("levetiracetam"), "Seizures (Angelman, 22q11.2) " + LB.exp("ANGELMAN ANTISEIZURE CHOICE")],
[dr("metformin"), "Type 2 diabetes (Prader-Willi adults) " + LB.exp("PWS DIABETES TREATMENT")],
["Growth hormone", "Prader-Willi (specialist; not on NEML) " + LB.exp("PWS GH AND FOOD SECURITY")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Neonates:</b> PWS feeding failure; 22q11.2 hypocalcaemic seizures and heart disease ${r(2)} ${r(5)}.</li>
<li><b>Adolescents/adults with 22q11.2:</b> psychiatric illness ${r(1)}.</li>
<li><b>Williams undergoing surgery:</b> higher anaesthetic risk ${r(4)}.</li>
<li><b>Parents of an affected child:</b> test for a mild or balanced form; recurrence risk counselling ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Neonate with truncus arteriosus and a seizure on day 3", "Check calcium; 22q11.2 FISH/microarray " + r(5)],
["Floppy newborn needing tube feeds, small genitals, normal karyotype", "Microarray/methylation for Prader-Willi " + r(2) + " " + LB.exp("15Q METHYLATION TEST")],
["5-year-old eating from bins, obese, short, skin picking", "Prader-Willi pattern — genetic test; food security plan " + r(2)],
["Toddler always laughing, no words, jerky gait, seizures", "Angelman — microarray/15q testing, EEG " + r(3)],
["Friendly talkative child with murmur and high calcium in infancy", "Williams — echo for SVAS, 7q11.23 FISH " + r(4)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>PWS: severe obesity, type 2 diabetes ${r(2)}.</li>
<li>Angelman: lifelong ID and seizures; near-normal life expectancy ${r(3)}.</li>
<li>Williams: heart failure from untreated SVAS; hypertension; adult obesity/diabetes ${r(4)}.</li>
<li>22q11.2: heart disease, infections, hypocalcaemic seizures, mental illness ${r(5)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Growth, weight, development and school at every visit ${r(2)} ${P("growth-monitoring", "Growth monitoring")}.</li>
<li>Heart, BP, calcium per syndrome ${r(4)} ${r(5)}.</li>
<li>Hearing, vision, scoliosis checks ${r(3)} ${r(4)} ${r(5)} ${LB.exp("SYNDROME SURVEILLANCE INTERVALS")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with developmental delay + multisystem features", [F.s("Plot growth; examine heart, palate, genitals; check calcium"), F.a, F.s("Chromosomal microarray (or FISH for a suspected region)"), F.a, F.d("Deletion found?"), F.a, F.b([["Yes", F.s("Syndrome-specific surveillance; test parents; genetic counselling")], ["No but strong suspicion of PWS/Angelman", F.s("Methylation / UPD / UBE3A testing")]]), F.a, F.e("Multidisciplinary follow-up: heart, endocrine, development, behaviour")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ordering only a karyotype", "Microdeletions missed", "Microarray or FISH " + r(1)],
["Not checking calcium in a neonate with a conotruncal defect", "Hypocalcaemic seizures", "Calcium + 22q11.2 test " + r(5)],
["Treating PWS obesity with advice alone", "Hyperphagia is biological", "Food security plan, supervision " + r(2)],
["Forgetting anaesthetic risk in Williams", "Cardiac events", "Cardiology pre-op " + r(4)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which parent's 15q11 copy is missing in Prader-Willi?", "The father's (paternal).")}
${qa("Intern/MO", "Typical heart lesion in Williams syndrome?", "Supravalvular aortic stenosis.")}
${qa("Registrar", "Why do neonates with 22q11.2 deletion have seizures?", "Hypocalcaemia from parathyroid hypoplasia.")}
${qa("Registrar", "Preferred test for microdeletions?", "Chromosomal microarray (or FISH).")}
${qa("Specialist", "Gene responsible for Angelman syndrome?", "UBE3A — maternal copy active in neurons.")}
${qa("Specialist", "What proportion of PWS is maternal uniparental disomy?", "About 25%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Microdeletion and Microduplication Syndromes. Powell-Hamilton NN. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/microdeletion-and-microduplication-syndromes" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics. Prader-Willi syndrome. <a href="https://medlineplus.gov/genetics/condition/prader-willi-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">MedlinePlus Genetics. Angelman syndrome. <a href="https://medlineplus.gov/genetics/condition/angelman-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-4">MedlinePlus Genetics. Williams syndrome. <a href="https://medlineplus.gov/genetics/condition/williams-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-5">MedlinePlus Genetics. 22q11.2 deletion syndrome. <a href="https://medlineplus.gov/genetics/condition/22q112-deletion-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-6">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no microdeletion syndrome section.</li>
<li id="ref-7">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck microdeletion syndromes", "<span class='pass'>Read</span>", "Sept 2025"],
["MedlinePlus Genetics PWS, Angelman, Williams, 22q11.2", "<span class='pass'>Read</span>", ""],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section"],
["Management specifics (GH, food security, calcium doses, antiseizure choice, methylation test)", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
