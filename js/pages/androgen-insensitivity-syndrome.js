/* Androgen insensitivity syndrome — NEW (batch N-397, 22 Dec 2026). Related: differences-sex-development, amenorrhoea-approach, inguinal-hernia-child, sex-chromosome-disorders, puberty-disorders, mullerian-anomalies, testicular-cancer, osteoporosis-adult, gender-incongruence, infertility-adult. Sources (search summaries): PMC8197511, PMC8026333, PMC6480640, PMC6917890 reviews (gonadectomy after puberty, no consensus, tumour risk 1–2% / 5–6%, 0.8–22% range, near 0% molecularly confirmed); Karger Sex Dev review; 2025 international survey (late-adolescence gonadectomy recommendation); Erasmus repository. Genetics, phenotypes, presentation, labs, MDT care, disclosure, HRT, dilators, bone health, gender identity and counselling recalled, marked. Calculator: aiscalc. */
registerPage({
id: "androgen-insensitivity-syndrome",
title: "Androgen insensitivity syndrome",
subtitle: "Reviews, surveys and case series (via search summary): complete AIS (CAIS) — gonadectomy commonly deferred until after puberty to allow natural feminisation and bone development, as tumour risk is low before puberty; recent guidelines recommend gonadectomy in late adolescence, though no consensus on timing; germ cell malignancy risk estimated 1–2% before puberty and 5–6% in adulthood, invasive tumours in adults rare, reported 0.8–22% in retained gonads, possibly near 0% in molecularly confirmed cases; close follow-up if gonads retained. Recalled: X-linked AR gene variants; 46,XY with testes and female (CAIS), ambiguous (partial AIS, PAIS) or male with infertility (mild AIS); CAIS presents as inguinal hernia/labial swelling containing testis in a girl, or primary amenorrhoea with normal breasts and absent/sparse pubic and axillary hair, short blind vagina, no uterus; labs — testosterone normal/high for male, LH high, AMH high; karyotype; AR gene testing; management — multidisciplinary DSD team, honest age-appropriate disclosure, psychological support; oestrogen replacement after gonadectomy; vaginal dilators; bone density; gender identity usually female in CAIS; PAIS sex assignment complex; offer genetic counselling (carrier mothers, 50% of XY children affected).",
age: "Infants (hernia, ambiguous genitalia), adolescents (primary amenorrhoea), adults", specs: ["endo","paeds","obg","uro"],
keywords: ["androgen insensitivity syndrome","ais","cais","complete androgen insensitivity","testicular feminisation","46 xy female","primary amenorrhoea no pubic hair","inguinal hernia girl testis","partial androgen insensitivity","androgen receptor"],
related: ["differences-sex-development","amenorrhoea-approach","inguinal-hernia-child","sex-chromosome-disorders","puberty-disorders","mullerian-anomalies","testicular-cancer","osteoporosis-adult","gender-incongruence","infertility-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A girl with an inguinal hernia containing a gonad, or a teenager with normal breasts but no periods, little pubic or underarm hair and no uterus, may have complete androgen insensitivity (46,XY with testes that make testosterone the body cannot respond to); confirm with karyotype and hormones, care through a specialist DSD team with honest, age-appropriate explanation, usually keep the testes until after puberty (natural feminisation) and then discuss removal in late adolescence because of a small cancer risk, with oestrogen replacement afterwards.${r(1,2)}</p>
<div class="glance">
<div><h4>Karyotype</h4><p>46,XY.</p></div>
<div><h4>Clue</h4><p>Hernia in a girl.</p></div>
<div><h4>Teen</h4><p>No periods, no uterus.</p></div>
<div><h4>Hair</h4><p>Sparse pubic hair.</p></div>
<div><h4>Gonads</h4><p>Remove after puberty.</p></div>
<div><h4>Care</h4><p>DSD team, disclosure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a gonad found during a girl's hernia repair should be biopsied and a karyotype sent; primary amenorrhoea needs examination, ultrasound and karyotype; refer to paediatric/adult endocrinology and gynaecology at JDWNRH (genetic testing abroad), with sensitive counselling and privacy for the family ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CAIS affects about 1 in 20,000–64,000 genetic males; PAIS frequency uncertain (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Androgen receptor (AR) variants on the X chromosome block testosterone and DHT action; testes form normally (SRY) and make AMH, so the uterus and upper vagina do not develop, while external genitalia develop female (CAIS) or ambiguous (PAIS); testosterone converted to oestrogen drives breast development at puberty.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of gonadectomy in CAIS (after puberty vs keeping gonads with surveillance) has no consensus; reported tumour risk varies widely.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infancy: inguinal hernia or labial swelling with testis; ambiguous genitalia (PAIS).</li><li>Adolescence: primary amenorrhoea, normal breasts, scant pubic/axillary hair, short blind vagina, no uterus.</li><li>Mild AIS: male with gynaecomastia, infertility.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["MRKH (Müllerian agenesis)", "46,XX, normal pubic hair, ovaries"],["5-alpha reductase deficiency", "Virilisation at puberty, high T:DHT ratio"],["Gonadal dysgenesis (Swyer)", "No breast development, uterus present"],["Leydig cell hypoplasia", "Low testosterone, high LH"],["Simple inguinal hernia", "Normal girl, no gonad in sac"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Karyotype; pelvic ultrasound/MRI (no uterus, gonad position).</li><li>Testosterone (male range), LH high, AMH high, oestradiol; hCG stimulation in infants.</li><li>AR gene sequencing; genetic counselling for mother and sisters.</li></ul>
` },

{ id: "staging", title: "AIS tool", html: `
<p>Enter age and findings: the tool suggests work-up and gonad plan.</p>
<div class="calc" data-calc="aiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary DSD team: endocrinology, gynaecology/urology, psychology, genetics.${r(1,2)}</li><li>CAIS: gonads usually kept until after puberty; discuss gonadectomy in late adolescence (or surveillance) — shared decision.</li><li>After gonadectomy: oestrogen replacement (e.g. ${dr("conjugated_oestrogen")} or estradiol) for bones and wellbeing.</li><li>Vaginal dilators when the person wishes; surgery rarely needed.</li><li>PAIS: individualised sex-of-rearing decisions, avoid unnecessary early irreversible surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Bone density monitoring; vitamin D and calcium (${dr("calcium_vitd")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: staged, honest disclosure; involve the young person in decisions.</li><li>Sisters/maternal relatives: carrier testing offered.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Testis found in a 2-year-old girl's hernia", "Karyotype, refer DSD team, hernia repair"],["Teen wants to know 'why no periods'", "Psychologist-supported disclosure"],["Woman with retained gonads declines surgery", "Annual surveillance (imaging, markers)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Germ cell tumour in retained gonads, osteoporosis, psychological distress, vaginal hypoplasia, infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly endocrine review; bone density; psychological support; gonad surveillance if retained.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Primary amenorrhoea, normal breasts, no uterus", [F.s("Karyotype, testosterone, LH, AMH"), F.a, F.d("46,XY with male-range testosterone?"), F.b([["Yes", F.e("CAIS — DSD team")], ["No", F.e("46,XX: MRKH and others")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking hernia contents in girls", "Missed AIS", "Inspect/biopsy gonad"],["Hiding the diagnosis", "Distrust, harm", "Planned disclosure"],["No oestrogen after gonadectomy", "Osteoporosis", "Hormone replacement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Karyotype in CAIS?", "46,XY.")}
${qa("Intern/MO", "Why is there no uterus?", "Testes make AMH, which removes Müllerian structures.")}
${qa("Specialist", "Usual gonadectomy timing in CAIS?", "After puberty, often late adolescence (shared decision).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gonadectomy and germ cell tumour risk in AIS: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8197511" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Different clinical presentations and management in CAIS (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6480640/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gonadectomy timing, tumour risk", "<span class='warn'>Search summary</span>", "Reviews/survey"],["Presentation, labs, MDT, disclosure, HRT", "<span class='warn'>Recalled</span>", "Specialist review"],["Calculator", "<span class='pass'>Tested</span>", "aiscalc"]], "qc")}
` }
]
});
