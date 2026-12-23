/* Premature ovarian insufficiency — NEW (batch N-194, 22 Dec 2026). Related: menopause-adult, infertility-adult, osteoporosis-adult, thyroid-adult, adrenal-insufficiency, cancer-survivorship, contraception-adult, lipids-adult, depression-adult. Sources (search summaries): Panay N, et al. Evidence-based guideline: premature ovarian insufficiency — ESHRE/ASRM/CRE WHiRL/IMS (Hum Reprod Open/Climacteric/Fertil Steril 2024; PubMed 39660328, 39647506; PMC11631070; UCL Discovery; Edinburgh; ASRM PDF; Monash; Western Sydney): only one elevated FSH &gt; 25 IU required for diagnosis; AMH testing, repeat FSH and/or AMH where diagnostic uncertainty; prevalence 3.5% higher than previously thought; adverse effects on QoL, fertility, bone, cardiovascular and cognitive health; HT can mitigate some effects; questions on optimal management remain. Oligo/amenorrhoea ≥ 4 months criterion, causes, karyotype + FMR1 for all, 21-hydroxylase and TPO antibodies, DXA at diagnosis, HRT 17β-oestradiol 2 mg/50–100 µg patch with progestogen until ~50, COCP alternative, spontaneous pregnancy ~5%, oocyte donation, psychological support recalled, marked. Calculator: poicalc. */
registerPage({
id: "premature-ovarian-insufficiency",
title: "Premature ovarian insufficiency",
subtitle: "Premature ovarian insufficiency (POI) is loss of ovarian function before age 40. The 2024 ESHRE/ASRM guideline puts its prevalence at about 3.5%. Most cases are idiopathic. Known causes are genetic (Turner syndrome, FMR1 premutation), autoimmune (adrenal, thyroid), iatrogenic (chemotherapy, radiotherapy, surgery) and infections. Diagnose with oligo/amenorrhoea for ≥ 4 months plus one FSH > 25 IU/L (2024 change; repeat FSH/AMH only if uncertain). Look for the cause (karyotype, FMR1, adrenal and thyroid antibodies). POI raises risks of osteoporosis, cardiovascular disease, cognitive decline and reduced quality of life. Give hormone therapy (HRT or combined oral contraceptive) at least until the average age of natural menopause (~50) unless contraindicated. Offer fertility counselling: spontaneous pregnancy occurs in ~5%, and oocyte donation is the main option.",
age: "Women < 40", specs: ["obg","endo"],
keywords: ["premature ovarian insufficiency","POI","premature menopause","primary ovarian insufficiency","FSH above 25","secondary amenorrhoea","Turner syndrome","fragile X premutation","hormone replacement young women","oocyte donation","bone density POI","ESHRE 2024"],
related: ["menopause-adult","infertility-adult","osteoporosis-adult","thyroid-adult","adrenal-insufficiency","cancer-survivorship","contraception-adult","lipids-adult","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">One FSH &gt; 25 IU/L suffices (2024 change);${r(1)} prevalence ~3.5%;${r(1,2)} hormone therapy mitigates bone, cardiovascular and cognitive risks.${r(1,3)}</p>
<div class="glance">
<div><h4>Age</h4><p>&lt; 40.</p></div>
<div><h4>Diagnose</h4><p>FSH &gt; 25 ×1.</p></div>
<div><h4>Cause</h4><p>Karyotype, FMR1.</p></div>
<div><h4>Treat</h4><p>HRT to ~50.</p></div>
<div><h4>Bone</h4><p>DXA.</p></div>
<div><h4>Fertility</h4><p>Counsel.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Young women with ≥ 4 months of amenorrhoea should have a pregnancy test, FSH, prolactin and TSH; POI is often missed and HRT not started ${LB.loc()}. Combined oral contraceptives are widely available and acceptable as hormone therapy where HRT is not ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Untreated POI shortens life expectancy (cardiovascular disease, osteoporosis) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Follicle depletion or dysfunction: reduced initial pool (Turner), accelerated atresia (FMR1, autoimmune, toxic) → low oestradiol, high FSH.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HRT vs COCP preference; AMH use.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oligo/amenorrhoea, hot flushes, night sweats, vaginal dryness, low libido, mood change, infertility; features of Turner syndrome or autoimmune disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pregnancy, PCOS, hyperprolactinaemia, hypothalamic amenorrhoea (low FSH), thyroid disease, Asherman syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test, FSH (&gt; 25 IU/L), oestradiol, prolactin, TSH.${r(1)}</li><li>Karyotype, FMR1 premutation; 21-hydroxylase and thyroid antibodies.</li><li>DXA; lipids, BP.</li></ul>
` },

{ id: "staging", title: "POI tool", html: `
<p>Enter age and FSH: the tool checks diagnosis and plan.</p>
<div class="calc" data-calc="poicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hormone therapy (estradiol + progestogen, or COCP) until ~50 unless contraindicated.${r(1)}</li><li>Bone: weight-bearing exercise, calcium/vitamin D, DXA follow-up.</li><li>Cardiovascular risk management; psychological support.</li><li>Fertility: counselling; oocyte donation; fertility preservation before gonadotoxic therapy.</li><li>Screen and treat associated autoimmune disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("conjugated_oestrogen")}; ${dr("calcium_vitd")}; estradiol patches/tablets, combined oral contraceptive (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Turner syndrome: cardiac and renal screening.</li><li>Cancer survivors: oncofertility; HRT usually safe unless hormone-sensitive cancer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["32-year-old, amenorrhoea 6 months, FSH 68", "POI: karyotype, FMR1, HRT"],["Refuses HRT fearing cancer", "Explain replacement not menopause HRT risks"],["Wants pregnancy", "Counsel ~5% spontaneous; oocyte donation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteoporosis, cardiovascular disease, cognitive decline, sexual dysfunction, infertility, psychological distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review; DXA every 3–5 years if normal on HRT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Woman &lt; 40 with amenorrhoea", [F.s("Pregnancy test, FSH, prolactin, TSH"), F.a, F.d("FSH &gt; 25?"), F.b([["Yes", F.e("POI: cause work-up, HRT to ~50, bone")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not starting HRT", "Bone/CV harm", "Treat to ~50"],["Telling patient she is infertile", "Possible pregnancy", "Counsel ~5%"],["No FMR1 test", "Family risk missed", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Age threshold?", "Before 40.")}
${qa("Intern/MO", "Diagnostic FSH (2024)?", "One FSH &gt; 25 IU/L.")}
${qa("Specialist", "HRT duration?", "Until average menopause age (~50).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Panay N, et al. Evidence-based guideline: premature ovarian insufficiency (2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39660328/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESHRE/ASRM POI guideline (PMC11631070) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/11631070" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ASRM. Evidence-based guideline: POI (via search summary). <a href="https://asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/evidence-based-guideline-premature-ovarian-insufficiency.pdf" target="_blank" rel="noopener">ASRM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FSH criterion, prevalence, HT benefits", "<span class='warn'>Search summary</span>", "ESHRE/ASRM 2024"],["Amenorrhoea duration, HRT regimen, fertility rates", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "poicalc"]], "qc")}
` }
]
});
