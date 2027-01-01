/* Persistent Müllerian duct syndrome — NEW (batch N-425, 22 Dec 2026). Related: undescended-testis-child, inguinal-hernia-child, five-alpha-reductase-deficiency, hypospadias, testicular-cancer, male-hypogonadism, sex-chromosome-disorders, genetic-counselling, male-infertility, testicular-microlithiasis. Sources (search summaries): Picard et al. "Persistent Müllerian duct syndrome: an update" (CSIRO RD17501 / connectsci — AMH biology, 85% mutations, 12% none, AMH levels by genotype, 157 cases, transverse testicular ectopia); Josso/Belville AMH and AMH receptor defects (PubMed 15878900); Karger 10.1159/000518273; AMHR2 novel variant with supernumerary testes and literature review (PMC11639886); ISS Italy rare disease page; Sorbonne HAL. Karyotype/phenotype, incidental surgical presentation, fertility, malignancy risk, surgical technique cautions, surveillance, differential recalled, marked. Calculator: pmdcalc. */
registerPage({
id: "persistent-mullerian-duct-syndrome",
title: "Persistent Müllerian duct syndrome",
subtitle: "Reviews (via search summary): AMH from fetal Sertoli cells binds AMHR2 to cause Müllerian regression; mutations in AMH and AMHR2 cause persistence of uterus and fallopian tubes in males; autosomal recessive, symptomatic only in males; ~85% of cases from AMH or AMHR2 mutations in similar proportions; ~12% have no detectable mutation (other pathways); circulating AMH normal for age in AMHR2 mutants, low/undetectable in AMH gene defects; Picard review of 157 cases describes presentations including bilateral cryptorchidism and unilateral forms; transverse testicular ectopia never observed in \"idiopathic\" PMDS with intact genes; reported germ cell tumour after bilateral orchidopexy; series focused on malignant risk from Müllerian remnants. Recalled: 46,XY, normally virilised male external genitalia; found incidentally at inguinal hernia repair or orchidopexy (\"hernia uteri inguinalis\") — uterus and tubes in the hernial sac; transverse testicular ectopia (both testes on one side); bilateral cryptorchidism; fertility often impaired (obstruction, testicular damage); malignancy risk — germ cell tumours in undescended testes (and rare Müllerian remnant cancer); management — orchidopexy (may need staged Fowler–Stephens), careful dissection preserving vas and vessels that run in the Müllerian structures, partial excision of remnants (avoid injuring vas/deferential vessels); hysterectomy not routine; long-term testicular self-examination and ultrasound surveillance; genetic testing and counselling; differential — other 46,XY DSD (but external genitalia normal here), Müllerian remnants after dysgenesis.",
age: "Infants and boys (diagnosed at surgery)", specs: ["uro","paeds","surg","endo"],
keywords: ["persistent mullerian duct syndrome","hernia uteri inguinalis","uterus in male","amh amhr2","transverse testicular ectopia","undescended testes with uterus","mullerian remnants male","pmds"],
related: ["undescended-testis-child","inguinal-hernia-child","five-alpha-reductase-deficiency","hypospadias","testicular-cancer","male-hypogonadism","sex-chromosome-disorders","genetic-counselling","male-infertility","testicular-microlithiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A normally virilised boy (46,XY) whose undescended testis or inguinal hernia repair reveals a uterus and fallopian tubes has persistent Müllerian duct syndrome, caused by absent AMH or a faulty AMH receptor; measure AMH (low in AMH defects, normal in receptor defects), test AMH/AMHR2, bring the testes down carefully without injuring the vas and vessels that run within the Müllerian structures, leave most remnants alone, and arrange lifelong testicular surveillance because undescended testes carry cancer risk.${r(1,2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Normal male.</p></div>
<div><h4>Inside</h4><p>Uterus, tubes.</p></div>
<div><h4>Genes</h4><p>AMH/AMHR2.</p></div>
<div><h4>Found</h4><p>At surgery.</p></div>
<div><h4>Care</h4><p>Orchidopexy.</p></div>
<div><h4>Watch</h4><p>Testis cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, if Müllerian structures are found during a hernia or undescended testis operation, do not remove them blindly — preserve the vas and vessels, complete orchidopexy where possible, and seek paediatric urology advice at JDWNRH or by referral; arrange karyotype and AMH testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; affects 46,XY males only (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Without AMH signalling the Müllerian ducts do not regress, so a uterus and tubes persist alongside normal testosterone-driven male development; the vas deferens runs in the uterine wall, complicating surgery.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How much remnant tissue to remove; hysterectomy indications.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Normal male genitalia with unilateral/bilateral cryptorchidism.</li><li>Inguinal hernia containing uterus ("hernia uteri inguinalis").</li><li>Transverse testicular ectopia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Ordinary cryptorchidism", "No Müllerian structures"],["46,XY gonadal dysgenesis", "Atypical genitalia, streak gonads"],["5-alpha-reductase deficiency", "Atypical genitalia, high T:DHT"],["Ovotesticular DSD", "Both tissue types"],["Female with CAH", "46,XX, high 17-OHP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Karyotype; serum AMH; testosterone, LH, FSH.</li><li>Ultrasound/MRI pelvis.</li><li>AMH/AMHR2 genetic testing.</li></ul>
` },

{ id: "staging", title: "PMDS tool", html: `
<p>Enter AMH level: the tool suggests which gene and next steps.</p>
<div class="calc" data-calc="pmdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Orchidopexy (staged Fowler–Stephens if high), preserving vas and vessels.${r(1,2)}</li><li>Partial remnant excision only where safe; avoid routine hysterectomy.</li><li>Intra-abdominal testis not placeable: consider removal (cancer risk) after counselling.</li><li>Fertility counselling; genetic counselling for family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Testosterone only if hypogonadal.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults diagnosed late: tumour risk assessment, imaging.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Uterus found during hernia repair", "Do not excise blindly; biopsy gonad, refer"],["Both testes on one side", "Transverse testicular ectopia — staged orchidopexy"],["Adult with intra-abdominal testis", "Discuss orchidectomy (cancer risk)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infertility, testicular germ cell tumour, surgical injury to vas.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual examination; testicular ultrasound as advised; self-examination teaching.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Müllerian structures in a 46,XY male", [F.s("AMH level, genetics"), F.a, F.d("AMH low?"), F.b([["Yes", F.e("AMH gene defect")], ["No", F.e("AMHR2 (receptor) defect or idiopathic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excising the uterus with the vas", "Sterility", "Careful partial excision"],["Leaving intra-abdominal testis unmonitored", "Cancer risk", "Orchidopexy or removal, surveillance"],["Assuming DSD with atypical genitalia", "Confusion", "External genitalia are normal in PMDS"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Karyotype?", "46,XY.")}
${qa("Intern/MO", "How is it usually found?", "At hernia repair or orchidopexy.")}
${qa("Specialist", "Genes?", "AMH and AMHR2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Picard JY et al. Persistent Müllerian duct syndrome: an update (via search summary). <a href="https://publish.csiro.au/RD/RD17501" target="_blank" rel="noopener">CSIRO</a></li>
<li id="ref-2">AMH and AMH receptor defects in PMDS (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15878900/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AMH biology, mutation proportions, AMH levels", "<span class='warn'>Search summary</span>", "Reviews"],["Surgical approach, malignancy, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pmdcalc"]], "qc")}
` }
]
});
