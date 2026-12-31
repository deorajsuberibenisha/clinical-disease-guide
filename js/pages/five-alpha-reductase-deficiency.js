/* 5-alpha-reductase type 2 deficiency (46,XY DSD) — NEW (batch N-424, 22 Dec 2026). Related: hypospadias, undescended-testis-child, congenital-adrenal-hyperplasia, puberty-disorders, gender-incongruence, male-hypogonadism, sex-chromosome-disorders, genetic-counselling, kallmann-syndrome, amenorrhoea-approach. Sources (search summaries): StatPearls 5-alpha-reductase deficiency (NBK539904 — 20–40% diagnosed, sex of rearing); PMC7167369; Hormones 2018 review (s42000-018-0013-9 — testosterone:DHT ratio, molecular testing, puberty virilisation, distress); Mendonca et al. DSD due to 5α-RD2 diagnosis to long-term outcome (PubMed 23044880 — ~60% role change); ISS Italy rare disease page (autosomal recessive sex-limited); PubMed 35793650 (phenotype variability, differential in 46,XY DSD). Populations, genital spectrum, puberty features, ratio thresholds, urinary steroid profile, differential, DHT gel, surgery timing, fertility, tumour risk recalled, marked. Calculator: srdcalc. */
registerPage({
id: "five-alpha-reductase-deficiency",
title: "5-alpha-reductase type 2 deficiency (46,XY DSD)",
subtitle: "Reviews (via search summary): SRD5A2 mutations cause 46,XY DSD by impaired conversion of testosterone to dihydrotestosterone (DHT); autosomal recessive, sex-limited; work-up — clinical, hormonal (elevated testosterone:DHT ratio), molecular testing; diagnosis made in only 20–40% (difficult); partial virilisation at puberty (rising testosterone, type 1 isoenzyme, residual activity) causing diagnostic uncertainty and distress; ~60% without childhood orchidectomy change to male social role at puberty; sex of rearing should consider confirmed SRD5A2 defect; include in differential of all newborns with 46,XY DSD and normal testosterone before gender assignment or surgery; wide phenotype variability even with same mutation. Recalled: more common in consanguineous communities (Dominican Republic, Papua New Guinea, Turkey, Middle East); newborn — atypical genitalia ranging from female-appearing with clitoromegaly, perineoscrotal hypospadias, blind vaginal pouch, bifid scrotum to micropenis; testes in labia/inguinal canals; normal Wolffian structures, no Müllerian structures (AMH normal); puberty — voice deepening, muscle, phallic growth, testicular descent, no gynaecomastia, sparse facial/body hair, no male-pattern baldness, small prostate; testosterone:DHT ratio > 10 (basal or after hCG stimulation — > 18 in infancy); urinary steroid profile (5β/5α metabolites) useful; differential — partial androgen insensitivity (AR gene, gynaecomastia at puberty), 17β-HSD3 deficiency, testicular dysgenesis, LH receptor defects; management — multidisciplinary DSD team, avoid irreversible surgery in infancy, psychological support, DHT gel or high-dose testosterone to increase phallic size, hypospadias repair, fertility possible with ART; gonads — low tumour risk, preserve.",
age: "Newborns, children and adolescents", specs: ["endo","paeds","uro","psych"],
keywords: ["5 alpha reductase deficiency","5-alpha reductase type 2","srd5a2","46 xy dsd","ambiguous genitalia newborn","virilisation at puberty girl","testosterone dht ratio","guevedoces"],
related: ["hypospadias","undescended-testis-child","congenital-adrenal-hyperplasia","puberty-disorders","gender-incongruence","male-hypogonadism","sex-chromosome-disorders","genetic-counselling","kallmann-syndrome","amenorrhoea-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A 46,XY baby with atypical genitalia (small phallus, perineal hypospadias, bifid scrotum, testes in the labioscrotal folds) and normal testosterone, or a girl who virilises at puberty without breast development, may have 5-alpha-reductase type 2 deficiency (SRD5A2); a high testosterone-to-DHT ratio (especially after hCG) and genetic testing confirm it; involve a multidisciplinary DSD team, avoid irreversible genital surgery or gonadectomy in infancy, and counsel that many individuals adopt a male gender identity at puberty.${r(1,2)}</p>
<div class="glance">
<div><h4>Karyotype</h4><p>46,XY.</p></div>
<div><h4>Defect</h4><p>T → DHT.</p></div>
<div><h4>Test</h4><p>T:DHT ratio.</p></div>
<div><h4>Gene</h4><p>SRD5A2.</p></div>
<div><h4>Puberty</h4><p>Virilises.</p></div>
<div><h4>Team</h4><p>DSD MDT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any newborn with atypical genitalia needs urgent paediatric assessment at JDWNRH (exclude salt-wasting congenital adrenal hyperplasia first), karyotype, and careful family counselling; avoid early irreversible surgery; specialised DSD care may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, more common in consanguineous populations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>DHT (from testosterone via 5α-reductase-2) drives external genital, prostate and facial hair development in fetal life; testosterone alone supports Wolffian ducts and much pubertal virilisation, explaining the pattern.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sex of rearing; timing of genital surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Newborn: micropenis/clitoromegaly, hypospadias, bifid scrotum, blind vaginal pouch.</li><li>Palpable gonads (testes).</li><li>Puberty: virilisation, no breast development, sparse beard.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Partial androgen insensitivity", "Gynaecomastia at puberty, AR variant, high LH"],["17β-HSD3 deficiency", "Low T:androstenedione ratio"],["Congenital adrenal hyperplasia (46,XX)", "46,XX, high 17-OHP, salt wasting"],["Gonadal dysgenesis", "Müllerian remnants, low AMH"],["Severe hypospadias", "Normal hormones"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Karyotype; electrolytes, 17-OHP (exclude CAH).</li><li>Testosterone, DHT (basal/hCG), LH, FSH, AMH; urinary steroid profile.</li><li>Pelvic ultrasound; SRD5A2 genetics.</li></ul>
` },

{ id: "staging", title: "5-ARD tool", html: `
<p>Enter testosterone and DHT: the tool calculates the ratio.</p>
<div class="calc" data-calc="srdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary DSD team; family-centred decisions.${r(1,2)}</li><li>Defer irreversible surgery/gonadectomy where possible.</li><li>DHT gel/testosterone for phallic growth; hypospadias repair.</li><li>Psychological support; fertility counselling (ART).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Androgen therapy under specialist supervision.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents raised female: gender identity support before decisions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Girl virilising at puberty", "Karyotype, hormones, sensitive counselling"],["Family pressure for early surgery", "MDT, defer if possible"],["Gender identity change", "Psychological support, legal/social help"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Psychosocial distress, infertility, surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong DSD clinic; puberty monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn atypical genitalia", [F.s("Electrolytes, 17-OHP, karyotype"), F.a, F.d("46,XY with normal T, high T:DHT?"), F.b([["Yes", F.e("5-ARD: SRD5A2 test, MDT")], ["No", F.e("Other DSD pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early gonadectomy", "Removes possible male puberty", "MDT, defer"],["Missing CAH", "Salt-wasting crisis", "Electrolytes, 17-OHP first"],["Assigning gender hastily", "Later distress", "Full work-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Enzyme function?", "Converts testosterone to DHT.")}
${qa("Intern/MO", "Key hormone test?", "Testosterone:DHT ratio.")}
${qa("Specialist", "Common outcome at puberty?", "Virilisation; many adopt male gender role.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. 5-alpha-reductase deficiency (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK539904/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">DSD due to 5α-reductase 2 deficiency: diagnosis to long-term outcome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23044880/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biology, ratio, puberty, gender change", "<span class='warn'>Search summary</span>", "Reviews"],["Genital spectrum, thresholds, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "srdcalc"]], "qc")}
` }
]
});
