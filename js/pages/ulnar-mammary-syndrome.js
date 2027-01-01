/* Ulnar-mammary syndrome — NEW (batch N-457, 22 Dec 2026). Related: holt-oram-syndrome, congenital-hand-differences, puberty-disorders, benign-breast, short-stature, genetic-counselling, anorectal-child, townes-brocks-syndrome, intellectual-disability-adult, hearing-loss. Sources (search summaries): Loyal and Laub review, PMC4183216 (autosomal dominant TBX3 haploinsufficiency with incomplete penetrance; ulnar-ray limb defects, breast and apocrine gland underdevelopment and genital abnormalities; core features before puberty of ulnar defects and hypoplastic nipples or areolas; genital anomalies less frequent in young males; reduced sweating and sparse axillary hair; hormonal deficiencies, delayed puberty particularly in males, dental problems, short stature and obesity; orthopaedic intervention, endocrine therapy for pubertal induction, fertility and growth, and cardiac surveillance); NORD; PMC11649972 case report of hypogonadotropic hypogonadism with pituitary hypoplasia. No genital management protocol was retrieved. The ulnar side as the mirror image of Holt-Oram syndrome, the apocrine defect as a unique and free diagnostic question, the spectrum of breast and nipple hypoplasia with anticipated inability to lactate, the need to measure gonadotrophins in boys with absent puberty, and the associated problems including congenital heart disease recalled, marked. Calculator: umscalc. */
registerPage({
id: "ulnar-mammary-syndrome",
title: "Ulnar-mammary syndrome",
subtitle: "Reviews and case reports (via search summary): this is an autosomal dominant disorder caused by TBX3 variants through haploinsufficiency, in which one working copy is not enough, and not everyone who carries a variant shows features, a pattern called incomplete penetrance; the main findings are ulnar-ray limb defects, underdevelopment of the breast and apocrine glands, and genital abnormalities, with core features often present before puberty including ulnar defects and hypoplastic nipples or areolas, while genital anomalies are less frequent in young males; reduced sweating and sparse axillary hair reflect the apocrine involvement, and other recognised features include hormonal deficiencies, delayed puberty particularly in males, dental problems, short stature and obesity, with one case report describing congenital hypogonadotropic hypogonadism associated with pituitary hypoplasia; the retrieved material describes no genital management protocol, but one treatment-oriented source notes that care can involve orthopaedic intervention for limb malformations, endocrine therapy for pubertal induction, fertility and growth, and cardiac surveillance. Recalled: the limb defect is on the ULNAR or little finger side, which is the mirror image of Holt-Oram syndrome and is the single feature that should be checked first, with absent or hypoplastic fifth and fourth fingers, hypoplasia of the ulna and occasionally a shortened forearm, and since the thumb is usually normal the condition is not confused with the radial ray syndromes once the side is noted; the finding that is unique among the limb syndromes and should be sought deliberately is the APOCRINE defect — absent or sparse axillary hair, little or no axillary sweating and absent axillary odour, sometimes with true absence of axillary tissue — and asking an adolescent whether they sweat under the arms is a diagnostic question that costs nothing; in girls the breast and nipple hypoplasia ranges from athelia with no nipple at all to mild hypoplasia, so the adolescent presenting with failure of breast development and odd hands has the diagnosis in front of the examiner, and inability to lactate should be anticipated and discussed in advance of pregnancy rather than discovered afterwards; in boys delayed puberty with hypogonadotropic hypogonadism is well described and needs testosterone induction, so a boy with ulnar defects and absent puberty should have gonadotrophins measured rather than being watched; and the associated problems worth screening for are dental anomalies, short stature with sometimes growth hormone deficiency, obesity, pyloric stenosis, imperforate anus and, importantly, congenital heart disease, since TBX3 lies within the same developmental pathway as TBX5.",
age: "Children, adolescents and adults", specs: ["endo","ortho","paeds"],
keywords: ["ulnar-mammary syndrome","tbx3","ulnar ray defect on the little finger side","absent axillary sweating and hair","breast and nipple hypoplasia","delayed puberty in boys","inability to lactate","mirror image of holt-oram"],
related: ["holt-oram-syndrome","congenital-hand-differences","puberty-disorders","benign-breast","short-stature","genetic-counselling","anorectal-child","townes-brocks-syndrome","intellectual-disability-adult","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Limb defects on the ULNAR, little finger side — the mirror image of Holt-Oram syndrome — with breast and nipple hypoplasia and an apocrine defect is ulnar-mammary syndrome. Ask whether the patient sweats under the arms: absent axillary sweating, hair and odour is unique among the limb syndromes and costs nothing to elicit.${r(1,2)}</p>
<div class="glance">
<div><h4>Hand</h4><p>Ulnar side.</p></div>
<div><h4>Axilla</h4><p>Dry, hairless.</p></div>
<div><h4>Breast</h4><p>Underdeveloped.</p></div>
<div><h4>Boys</h4><p>Puberty late.</p></div>
<div><h4>Milk</h4><p>May not come.</p></div>
<div><h4>Gene</h4><p>TBX3.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask the adolescent with odd hands whether they sweat under the arms and whether they have axillary hair — absent apocrine function with ulnar-side limb defects makes this diagnosis at no cost. In a boy with ulnar defects and absent puberty, measure gonadotrophins rather than waiting. Warn women before pregnancy that lactation may not be possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant TBX3 haploinsufficiency with incomplete penetrance ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>TBX3 patterns the posterior limb, mammary and apocrine placodes and the genital ridge; one functional copy is insufficient.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No genital management protocol was retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Ulnar-ray defects: absent or hypoplastic fifth and fourth fingers, ulnar hypoplasia, shortened forearm, with a usually normal thumb.</li><li>Breast and nipple hypoplasia from athelia to mild underdevelopment, with inability to lactate; absent or sparse axillary hair, sweating and odour.</li><li>Genital anomalies; delayed puberty with hypogonadotropic hypogonadism, especially in males; dental anomalies, short stature, obesity; heart disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Holt-Oram syndrome", "RADIAL side defects with cardiac conduction disease; TBX5"],["Poland syndrome", "Unilateral pectoral absence with hand hypoplasia"],["Ectodermal dysplasia", "Hair, teeth and eccrine involvement; different genes"],["Miller syndrome", "Postaxial with facial dysostosis; DHODH"],["Turner syndrome", "Short stature with ovarian failure; karyotype"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Examine the axillae for hair, sweating and odour; examine nipples and breast tissue.</li><li>Hand and forearm radiographs; echocardiogram and electrocardiogram.</li><li>Gonadotrophins, testosterone or oestradiol, growth hormone axis where short; TBX3 sequencing; dental review.</li></ul>
` },

{ id: "staging", title: "Ulnar-mammary tool", html: `
<p>Note the features present and enter age: the tool confirms the pattern and sets the endocrine plan.</p>
<div class="calc" data-calc="umscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Orthopaedic and hand surgery for limb malformations.${r(1,2)}</li><li>Endocrine therapy for pubertal induction, fertility and growth, including testosterone in boys with hypogonadotropic hypogonadism.</li><li>Cardiac surveillance; dental care; weight management.</li><li>Discuss inability to lactate before pregnancy; offer breast reconstruction where wanted; genetic counselling about dominant inheritance with incomplete penetrance.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("somatropin")} where growth hormone deficient; sex steroid induction as indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescent girls: failure of breast development with odd hands is the classic presentation.</li><li>Adolescent boys: measure gonadotrophins rather than watching.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Assumed Holt-Oram syndrome", "Check which side of the hand is affected"],["Lactation failure after delivery", "Anticipate and discuss in advance"],["Unaffected-looking parent", "Penetrance is incomplete; examine and test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infertility and delayed puberty, psychological effects of breast absence, limb functional limitation, cardiac lesions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endocrine review through puberty; annual cardiac, dental and growth review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent with ulnar-side limb defects", [F.s("Examine axillae and breasts; gonadotrophins and sex steroids; echocardiogram; TBX3 sequencing"), F.a, F.d("Apocrine or mammary hypoplasia present?"), F.b([["Yes", F.e("Ulnar-mammary syndrome: endocrine induction, surgery, cardiac surveillance")], ["No", F.e("Another limb reduction syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about sweating", "A free diagnostic sign lost", "Ask every patient"],["Watching absent puberty", "Years of delay", "Measure gonadotrophins"],["Not warning about lactation", "Distress after delivery", "Discuss before pregnancy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which side of the limb is affected?", "The ulnar, little finger side.")}
${qa("Intern/MO", "Which gene?", "TBX3.")}
${qa("Specialist", "Which unique examination finding helps?", "Absent axillary sweating, hair and odour.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ulnar-mammary syndrome: presentation, genetics, diagnosis and treatment (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4183216/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Ulnar-mammary syndrome with hypogonadotropic hypogonadism (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11649972" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene and mechanism with incomplete penetrance, core features and their timing, apocrine and endocrine involvement, treatment domains", "<span class='warn'>Search summary</span>", "Review/case report"],["Ulnar side as the mirror of Holt-Oram, the axillary sweating question, spectrum of breast hypoplasia and lactation failure, gonadotrophins in boys, associated problems", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "umscalc"]], "qc")}
` }
]
});
