/* Sex chromosome disorders — Turner syndrome (45,X and variants) and Klinefelter syndrome (47,XXY and variants); X-inactivation basics.
   NEW page (batch N-46, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   (1) Merck Manual Professional — Turner Syndrome (Powell-Hamilton, Sept 2025): complete or partial monosomy X in phenotypic females;
   short stature, ovarian dysgenesis → hypergonadotropic hypogonadism, infertility, multi-organ anomalies, neurocognitive deficits;
   ~1/2500 live female births; 99% of 45,X conceptions miscarry; ~45% 45,X (80% lost paternal X), most others mosaic (45,X/46,XX,
   45,X/47,XXX), ring X, isochromosome Xq; Y mosaicism (45,X/46,XY) may give male, female or ambiguous phenotype; coarctation, aortic
   dilatation, bicuspid aortic valve; hypertension with age even without coarctation; renal anomalies, haemangiomas; GI telangiectasia
   (bleeding, protein loss); hearing loss; strabismus, hyperopia → amblyopia; thyroiditis, diabetes, coeliac disease commoner; DDH risk
   in infants; ~10% adolescents scoliosis; osteoporosis and fractures; streak gonads in almost all; spontaneous puberty 15–40%, menarche
   only 2–10%; intellectual disability rare but nonverbal learning disability and ADHD common (poor maths/performance, normal verbal IQ);
   neonate — dorsal lymphoedema of hands/feet, loose neck skin; webbed neck, broad shield chest, widely spaced nipples; short stature
   compared with family, obesity; low posterior hairline, ptosis, pigmented naevi, short 4th metacarpals/metatarsals, nail hypoplasia,
   increased carrying angle; coarctation → high arm BP, weak femoral pulses; diagnosis — clinical suspicion, karyotype/FISH/microarray;
   echo or MRI; Y-specific probe studies in all with gonadal dysgenesis (gonadoblastoma risk; prophylactic gonadectomy often
   recommended though controversial); surveillance — cardiology with echo + ECG at diagnosis and ongoing; BP and lipids; renal ultrasound
   at diagnosis (annual urinalysis, BUN, creatinine if anomaly); audiogram every 3–5 years; scoliosis/kyphosis yearly in childhood and
   adolescence; hip evaluation; ophthalmology at 12–18 months or diagnosis, then yearly; TFT at diagnosis then yearly; coeliac screen;
   yearly glucose screening from age 10; growth and puberty monitoring; treatment — no specific therapy; hypertension, lipids, glucose,
   thyroid; coarctation repaired surgically; lymphoedema — hosiery, massage; growth hormone; oestrogen to start puberty at 12–13 years,
   then oestrogen/progestin; GH with oestrogen until epiphyses fuse; oestrogen helps bone density and possibly executive function;
   mosaic patients may conceive — contraception; fertility often needs assisted methods; psychosocial and educational support; genetic
   counselling.
   (2) Merck — Klinefelter Syndrome (47,XXY) (Sept 2025): ≥ 2 X + 1 Y, phenotypic male; small testes, hypergonadotropic hypogonadism,
   infertility, tall stature, variable cognitive/metabolic/psychosocial impairment; most common sex chromosome disorder (registry 6/10 000
   male births; likely under-diagnosed); extra X maternal ~50%; tall with long limbs; small firm testes, small penis; ~30% gynaecomastia;
   puberty at normal age, light facial hair; verbal learning disorders; many look and learn normally; FSH increased; diabetes, chronic
   lung disease, varicose veins, hypothyroidism, breast cancer more often; mosaicism ~15% (may be fertile); 48,XXXY etc — each extra X
   ~15–16 IQ points lower, expressive language most affected; diagnosis — incidental prenatal karyotype, adolescent small testes +
   gynaecomastia, hypogonadism work-up (LH, FSH, testosterone → karyotype), infertility evaluation; karyotype/FISH/microarray;
   treatment — endocrinology for testosterone (start at puberty or when hypogonadism evident); fertility-preservation counselling early
   after puberty onset (sperm retrieval success falls with age and after hormone start); speech and language therapy, neuropsychological
   testing. Tremor may mimic essential tremor (Merck FXTAS chapter).
   (3) Merck — Overview of Sex Chromosome Abnormalities (Sept 2025): aneuploidy, deletions, duplications, mosaicism; often not suspected
   prenatally; found incidentally or at puberty; X abnormalities milder than autosomal; 47,XXX females often normal and fertile; Lyon
   hypothesis — all but one X inactivated (~day 16) via XIST; random → all females mosaic; skewed inactivation explains symptoms in
   carrier females (haemophilia, muscular dystrophy).
   (4) MedlinePlus Genetics — Turner syndrome: short stature evident by about age 5; ovarian tissue mostly lost before birth; ~30% webbed
   neck, low hairline, lymphoedema, skeletal or kidney problems; one-third to one-half born with heart defect; usually normal intelligence;
   ~1/2000 female newborns; SHOX loss → short stature; mostly not inherited. (5) MedlinePlus Genetics — Klinefelter syndrome: up to 65%
   never diagnosed; small testes, low testosterone; some cryptorchidism; untreated → delayed/incomplete puberty, gynaecomastia, low muscle
   and bone mass, sparse hair, fatigue; up to half may father children with assisted reproduction; 2–3 inches taller than expected for
   family; clinodactyly, flat feet, radioulnar synostosis; hypotonia, motor and speech delay; receptive > expressive language; dyslexia;
   intellectual disability very rare; anxiety, depression, ADHD (inattentive), autism more likely; metabolic syndrome, tremor,
   osteoporosis, autoimmune disease (SLE, RA); ~1/650 male newborns.
   Bhutan STG 2024: no Turner or Klinefelter section (grep 6 Dec 2026). NEML 2025: ethinyloestradiol, conjugated oestrogen 0.625 mg,
   medroxyprogesterone, thyroxine listed; testosterone and growth hormone (somatropin) not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "sex-chromosome-disorders",
title: "Sex Chromosome Disorders: Turner and Klinefelter Syndromes",
subtitle: "A short girl who has not started puberty, or a tall boy with small firm testes and breast growth — karyotype, look for the hidden heart, kidney, thyroid and learning problems, and replace the missing sex hormone",
age: "Child + adult", specs: ["paeds", "endo", "obg", "medicine", "cardio"],
keywords: ["Turner syndrome", "45,X", "monosomy X", "mosaic Turner", "webbed neck", "shield chest", "short stature girl", "primary amenorrhoea", "streak gonads", "coarctation Turner", "bicuspid aortic valve", "gonadoblastoma", "Y material", "Klinefelter syndrome", "47,XXY", "small testes", "gynaecomastia adolescent", "hypergonadotropic hypogonadism", "male infertility azoospermia", "testosterone replacement", "growth hormone Turner", "karyotype", "Lyon hypothesis", "X inactivation", "47,XXX"],
related: ["puberty-disorders", "growth-monitoring", "chd-child", "aortic-aneurysm-dissection", "infertility-adult", "coeliac-malabsorption", "thyroid-child", "hearing-loss", "scoliosis", "hip-child", "osteoporosis-adult", "breast-cancer-adult", "fragile-x-syndrome", "down-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Sep 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Turner (girl)</h4><p>Newborn puffy hands/feet and loose neck skin; later short stature, webbed neck, broad chest, no puberty or primary amenorrhoea; coarctation/bicuspid valve ${r(1)} ${r(4)}.</p></div>
<div><h4>Klinefelter (boy)</h4><p>Tall, long limbs, small firm testes, small penis, gynaecomastia (~30%), light facial hair, verbal learning problems, infertility ${r(2)} ${r(5)}.</p></div>
<div><h4>Confirm</h4><p>Karyotype (± FISH/microarray). In Turner with gonadal dysgenesis, look for Y material (gonadoblastoma risk) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Turner: growth hormone, oestrogen at 12–13 years, heart/kidney/thyroid/coeliac/hearing surveillance. Klinefelter: testosterone from puberty, early fertility counselling, speech therapy ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on Turner or Klinefelter syndrome ${r(6)}. Karyotype needs a referral laboratory ${LB.exp("KARYOTYPE ACCESS BHUTAN")}. NEML 2025 lists ethinyloestradiol, ${dr("conjugated_oestrogen")} 0.625 mg, medroxyprogesterone and ${dr("thyroxine")}; testosterone and growth hormone were not found ${r(7)} ${LB.loc()}. Measure height at every child visit and plot it — short stature in a girl is often the only early clue ${r(1)} ${P("growth-monitoring", "Growth monitoring")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["", "Turner syndrome", "Klinefelter syndrome"], [
["Karyotype", "45,X (~45%); mosaic 45,X/46,XX or 45,X/47,XXX; ring X; isochromosome Xq " + r(1), "47,XXY; mosaic ~15%; 48,XXXY and more X rarer " + r(2)],
["Frequency", "~1/2000–2500 live female births; 99% of 45,X conceptions miscarry " + r(1) + " " + r(4), "~1/650 male births (most common sex chromosome disorder); up to 65% never diagnosed " + r(5)],
["Gonads", "Streak gonads; hypergonadotropic hypogonadism; infertility " + r(1), "Small testes; hypergonadotropic hypogonadism; infertility " + r(2)],
["Height", "Short (SHOX loss), evident by about age 5 " + r(4), "Tall, long limbs " + r(2)],
["Intellect", "Usually normal; nonverbal learning disability, ADHD, weak maths " + r(1), "Usually normal; verbal/expressive language and reading problems " + r(2) + " " + r(5)]
])}
<p>Other sex chromosome conditions: 47,XXX females often look normal and are fertile; X abnormalities are milder than autosomal ones ${r(3)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>In females all but one X is inactivated early in embryonic life (Lyon hypothesis, via <i>XIST</i>), but some genes escape inactivation and are needed for normal development — so missing one X (Turner) or having an extra X (Klinefelter) still matters. Inactivation is random, making every female a mosaic; skewed inactivation explains symptoms in some carrier females of X-linked disease ${r(3)}. In Turner syndrome loss of the X short arm (including <i>SHOX</i>) gives short stature and skeletal features; ovarian follicles die before birth ${r(1)} ${r(4)}. In Klinefelter syndrome germ cells do not survive in the testes, so sperm and androgens fall ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Prophylactic gonadectomy with Y material in Turner", "Often recommended (gonadoblastoma risk) but controversial " + r(1)],
["Timing of testosterone in Klinefelter", "Typically at puberty or when hypogonadism evident; newer studies suggest early hormone therapy may help development/behaviour " + r(2)],
["Turner frequency", "1/2500 (Merck) vs 1/2000 (MedlinePlus) " + r(1) + " " + r(4)],
["Klinefelter frequency", "6/10 000 in a registry (Merck) vs 1/650 (MedlinePlus) — under-diagnosis " + r(2) + " " + r(5)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Turner syndrome</h4>
${tbl(["Age", "Features"], [
["Newborn", "Dorsal lymphoedema of hands and feet; loose skin folds at the back of the neck; often otherwise mild " + r(1)],
["Child", "Short compared with family; obesity; webbed neck, low posterior hairline, broad shield chest with widely spaced nipples, increased carrying angle, short 4th metacarpals, nail hypoplasia, ptosis, many naevi " + r(1)],
["Adolescent", "Absent or incomplete puberty, no breast development, primary (or secondary) amenorrhoea; spontaneous puberty 15–40%, menarche only 2–10% " + r(1) + " " + P("puberty-disorders", "Puberty disorders")],
["Heart", "Coarctation (high arm BP, weak femoral pulses), bicuspid aortic valve, aortic dilatation; hypertension with age " + r(1) + " " + P("chd-child", "Congenital heart disease")],
["Other", "Renal anomalies; hearing loss; strabismus, hyperopia, amblyopia; thyroiditis, diabetes, coeliac; DDH; scoliosis (~10%); osteoporosis and fractures; GI telangiectasia " + r(1)]
])}
<h4>Klinefelter syndrome</h4>
${tbl(["Age", "Features"], [
["Infant/child", "Hypotonia, motor and speech delay; some undescended testes; clinodactyly, flat feet " + r(5)],
["School", "Expressive language and reading problems, inattention, anxiety; autism more likely " + r(2) + " " + r(5)],
["Adolescent", "Tall with long limbs; small firm testes, small penis; gynaecomastia ~30%; puberty on time but light facial hair " + r(2)],
["Adult", "Infertility (often the presentation); low muscle and bone mass, fatigue if untreated; diabetes, metabolic syndrome, chronic lung disease, varicose veins, hypothyroidism, breast cancer, autoimmune disease, tremor " + r(2) + " " + r(5)]
])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Presentation", "Think also of"], [
["Short girl", "Familial/constitutional short stature, hypothyroidism, coeliac disease, GH deficiency " + LB.exp("SHORT STATURE DIFFERENTIAL") + " " + P("growth-monitoring", "Growth")],
["Delayed puberty, high FSH (girl)", "Other primary ovarian insufficiency (including FMR1 premutation) " + r(1) + " " + P("fragile-x-syndrome", "Fragile X")],
["Delayed puberty, low FSH", "Constitutional delay, hypogonadotropic hypogonadism " + LB.exp("HYPOGONADOTROPIC DIFFERENTIAL") + " " + P("puberty-disorders", "Puberty disorders")],
["Webbed neck in a boy or girl with normal karyotype", "Noonan syndrome " + LB.exp("NOONAN VS TURNER")],
["Adolescent gynaecomastia", "Physiological pubertal gynaecomastia; check testicular size " + r(2) + " " + LB.exp("PUBERTAL GYNAECOMASTIA COMMON")],
["Tall boy with long limbs", "Marfan syndrome " + LB.exp("MARFAN VS KLINEFELTER") + " " + P("marfan-ehlers-danlos", "Marfan/EDS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Karyotype</b>, FISH and/or chromosomal microarray to confirm ${r(1)} ${r(2)}.</li>
<li><b>Turner with gonadal dysgenesis:</b> Y-specific probe studies for 45,X/46,XY mosaicism ${r(1)}.</li>
<li><b>Klinefelter / hypogonadal boys:</b> LH, FSH (high), testosterone (low) → karyotype; semen analysis in infertility ${r(2)}.</li>
</ul>
<h4>Turner surveillance (from diagnosis)</h4>
${tbl(["Area", "Test"], [
["Heart", "Echo (or MRI) + ECG at diagnosis; ongoing for aortic dilatation and conduction problems; BP and lipids regularly " + r(1)],
["Kidney", "Renal ultrasound at diagnosis; annual urinalysis, urea, creatinine if anomaly " + r(1)],
["Hearing", "Audiogram every 3–5 years " + r(1) + " " + P("hearing-loss", "Hearing loss")],
["Spine and hips", "Scoliosis/kyphosis check yearly in childhood/adolescence; hip examination " + r(1) + " " + P("scoliosis", "Scoliosis") + " " + P("hip-child", "Hip")],
["Eyes", "Ophthalmology at 12–18 months or diagnosis, then yearly " + r(1)],
["Thyroid / coeliac / glucose", "TFT at diagnosis then yearly; coeliac antibodies; yearly glucose from 10 years " + r(1) + " " + P("thyroid-child", "Thyroid") + " " + P("coeliac-malabsorption", "Coeliac")],
["Growth and puberty", "Close monitoring " + r(1)]
])}
` },

{ id: "staging", title: "Turner / Klinefelter care planner", html: `<div class="calc" data-calc="sexchrplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Turner syndrome</h4>
<ul>
<li>No treatment for the chromosome itself — manage each problem with a multidisciplinary team ${r(1)}.</li>
<li><b>Growth hormone</b> to increase height; can continue with oestrogen until epiphyses fuse ${r(1)}.</li>
<li><b>Oestrogen</b> to start puberty, typically at 12–13 years; then oestrogen/progestin to maintain secondary sex characteristics and bone density (may also help attention and visuospatial skills) ${r(1)} ${P("puberty-disorders", "Puberty")}.</li>
<li>Coarctation repaired surgically; other cardiac anomalies monitored/repaired ${r(1)} ${P("chd-child", "CHD")}.</li>
<li>Screen for and treat hypertension, dyslipidaemia, glucose intolerance, thyroid disease ${r(1)}.</li>
<li>Lymphoedema: support hosiery, massage ${r(1)}.</li>
<li>Y material: discuss prophylactic gonadectomy ${r(1)}.</li>
<li>Mosaic Turner can conceive — contraception if needed; others need assisted fertility methods ${r(1)} ${P("infertility-adult", "Infertility")}.</li>
<li>Educational (nonverbal/maths) and psychosocial support; genetic counselling ${r(1)}.</li>
</ul>
<h4>Klinefelter syndrome</h4>
<ul>
<li>Endocrinology review; <b>testosterone</b> from puberty or when hypogonadism is evident (male characteristics, muscle, bone, psychosocial function) ${r(2)}.</li>
<li><b>Fertility preservation counselling early after puberty starts</b> — sperm retrieval success falls with age and after testosterone is begun ${r(2)}.</li>
<li>Speech and language therapy; neuropsychological testing for language, reading, cognition ${r(2)}.</li>
<li>Watch for diabetes, hypothyroidism, breast lumps, varicose veins ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Growth hormone (somatropin)", "Turner short stature — not on NEML " + r(1)],
[dr("conjugated_oestrogen") + " / ethinyloestradiol", "Turner puberty induction and maintenance " + r(1) + " " + LB.exp("OESTROGEN DOSE ESCALATION TURNER")],
["Medroxyprogesterone (progestin)", "Added after oestrogen priming / cyclic " + r(1) + " " + LB.exp("PROGESTIN TIMING TURNER")],
["Testosterone", "Klinefelter hypogonadism — not on NEML " + r(2)],
[dr("thyroxine"), "Associated hypothyroidism " + r(1) + " " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Newborn girl with puffy hands and feet:</b> karyotype ${r(1)}.</li>
<li><b>Primary amenorrhoea:</b> Turner must be excluded ${r(1)}.</li>
<li><b>Infertile men with azoospermia and small testes:</b> karyotype ${r(2)}.</li>
<li><b>Pregnancy in Turner:</b> aortic dilatation risk ${LB.exp("TURNER PREGNANCY AORTIC RISK")} ${P("aortic-aneurysm-dissection", "Aortic disease")}.</li>
<li><b>Incidental prenatal 47,XXY:</b> counsel that many have normal appearance and intellect ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Girl, 11, height well below parents' range, normal intellect", "Karyotype; if Turner, refer for growth hormone and start surveillance " + r(1)],
["16-year-old girl with primary amenorrhoea, high FSH", "Karyotype; check heart (coarctation, bicuspid valve) and kidneys " + r(1)],
["Turner karyotype shows 45,X/46,XY", "Gonadoblastoma risk — discuss gonadectomy " + r(1)],
["Tall 15-year-old boy, small firm testes, gynaecomastia, reading difficulty", "LH/FSH/testosterone, karyotype; fertility counselling before testosterone " + r(2)],
["Couple's infertility, man has azoospermia", "Karyotype for Klinefelter; assisted reproduction counselling " + r(2) + " " + r(5)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li><b>Turner:</b> aortic dilatation and dissection risk, hypertension, hearing loss, diabetes, thyroid disease, osteoporosis, infertility, gonadoblastoma with Y material ${r(1)} ${LB.exp("TURNER AORTIC DISSECTION")}.</li>
<li><b>Klinefelter:</b> infertility, osteoporosis, metabolic syndrome, diabetes, breast cancer, autoimmune disease ${r(2)} ${r(5)} ${P("breast-cancer-adult", "Breast cancer")}.</li>
<li>Most with Turner have normal intelligence; most with 47,XXY live independent lives ${r(4)} ${r(5)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Turner: surveillance table above; growth and puberty at each visit ${r(1)}.</li>
<li>Klinefelter: testosterone effect, bone health, glucose, thyroid, breast examination ${r(2)} ${LB.exp("KLINEFELTER FOLLOW-UP INTERVAL")}.</li>
<li>Both: school progress and mental health ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Short girl / absent puberty, or boy with small testes / gynaecomastia / infertility", [F.s("Plot height; examine for dysmorphic features, testes, breasts"), F.a, F.s("LH, FSH (high = gonadal failure) → karyotype"), F.a, F.d("Karyotype?"), F.a, F.b([["45,X or mosaic", F.s("Turner: echo, renal US, TFT, coeliac, hearing, eyes; GH; oestrogen at 12–13 y; check Y material")], ["47,XXY", F.s("Klinefelter: testosterone at puberty; early fertility counselling; speech therapy")]]), F.a, F.e("Genetic counselling + school and psychosocial support")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not plotting height", "Turner found only at puberty — growth window lost", "Plot every visit " + r(1)],
["Missing coarctation", "Hypertension, heart failure", "Compare arm/leg BP and femoral pulses " + r(1)],
["Ignoring Y material", "Gonadoblastoma", "Y probes in gonadal dysgenesis " + r(1)],
["Starting testosterone before fertility counselling", "Lower sperm retrieval success", "Counsel early after puberty onset " + r(2)],
["Dismissing teenage gynaecomastia without checking testes", "Klinefelter missed", "Examine testes " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two cardiac lesions typical of Turner syndrome?", "Coarctation of the aorta and bicuspid aortic valve (also aortic dilatation).")}
${qa("Intern/MO", "Klinefelter karyotype?", "47,XXY.")}
${qa("Registrar", "When is oestrogen typically started in Turner syndrome?", "Around 12–13 years to induce puberty.")}
${qa("Registrar", "Why look for Y chromosome material in Turner?", "Risk of gonadoblastoma — prophylactic gonadectomy may be advised.")}
${qa("Specialist", "Why counsel about fertility before testosterone in Klinefelter?", "Sperm retrieval success falls with age and after hormone initiation.")}
${qa("Specialist", "Effect of each extra X in 48,XXXY and beyond?", "About 15–16 IQ points lower each, especially expressive language.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Turner Syndrome. Powell-Hamilton NN. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/turner-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Klinefelter Syndrome (47,XXY). Powell-Hamilton NN. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/klinefelter-syndrome-47-xxy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Overview of Sex Chromosome Abnormalities. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/overview-of-sex-chromosome-abnormalities" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">MedlinePlus Genetics. Turner syndrome. <a href="https://medlineplus.gov/genetics/condition/turner-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-5">MedlinePlus Genetics. Klinefelter syndrome. <a href="https://medlineplus.gov/genetics/condition/klinefelter-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-6">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no Turner/Klinefelter section.</li>
<li id="ref-7">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck Turner, Klinefelter, sex chromosome overview", "<span class='pass'>Read</span>", "Sept 2025"],
["MedlinePlus Genetics Turner + Klinefelter", "<span class='pass'>Read</span>", ""],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; oestrogens, medroxyprogesterone, thyroxine listed"],
["Hormone doses, pregnancy/aortic risk, short-stature differentials", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
