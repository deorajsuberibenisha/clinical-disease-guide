/* Genitourinary syndrome of menopause (GSM) — NEW (batch N-288, 22 Dec 2026). Related: menopause-adult, dyspareunia-approach, female-sexual-dysfunction, uti-adult, postmenopausal-bleeding, urinary-incontinence-adult, lichen-sclerosus, breast-cancer-adult, premature-ovarian-insufficiency, vulvodynia. Sources (search summaries): The 2020 genitourinary syndrome of menopause position statement of NAMS (Menopause 2020; PubMed 32852449) — first line for less-severe symptoms: lubricants and long-acting moisturisers; vaginal oestrogen, DHEA, ospemifene, systemic HT; insufficient data on safety in breast cancer — decide with oncologist; long-term endometrial safety data lacking. Prevalence, signs, no-progestogen point, tamoxifen/AI nuance and pelvic floor therapy recalled (NICE NG23 menopause 2024; NAMS/ISSWSH 2018), marked. Calculator: gsmcalc. */
registerPage({
id: "genitourinary-syndrome-menopause",
title: "Genitourinary syndrome of menopause (GSM)",
subtitle: "Chronic, progressive vulvovaginal and lower urinary tract symptoms caused by oestrogen deficiency. It was previously called vulvovaginal atrophy or atrophic vaginitis. It affects about half of postmenopausal women and also occurs with aromatase inhibitors, GnRH analogues, breastfeeding and premature ovarian insufficiency. Unlike hot flushes, it does not improve with time. Symptoms: Vaginal dryness, burning, itching; Dyspareunia, postcoital bleeding; Urinary urgency, frequency and dysuria; recurrent UTIs; Signs: pale, thin vaginal mucosa with loss of rugae, petechiae, narrowed introitus, urethral caruncle; vaginal pH over 5. Assessment: exclude other causes (infection, lichen sclerosus, dermatoses, malignancy). Investigate postmenopausal bleeding as for cancer. Management (NAMS 2020 position statement, via search summary): First line for milder symptoms: non-hormonal lubricants with sexual activity, and long-acting vaginal moisturisers used regularly; Low-dose vaginal oestrogen (cream, tablet or ring) is effective for moderate to severe symptoms and for recurrent UTI prevention. Systemic absorption is minimal; no progestogen is needed with low-dose vaginal oestrogen (recalled). Long-term endometrial safety data are limited, so investigate any bleeding; Other options: vaginal DHEA (prasterone); ospemifene (oral SERM); systemic HRT if vasomotor symptoms are also present (it may still need vaginal oestrogen in addition); Pelvic floor physiotherapy and dilators for dyspareunia and vaginismus; sexual counselling; Breast cancer survivors: non-hormonal options first. Data on vaginal oestrogen, DHEA and ospemifene safety are insufficient, so decide jointly with the oncologist. Low-dose vaginal oestrogen may be considered for severe symptoms, especially on tamoxifen; caution with aromatase inhibitors (recalled);",
age: "Peri- and postmenopausal women", specs: ["obg","uro"],
keywords: ["genitourinary syndrome of menopause","GSM vulvovaginal atrophy","atrophic vaginitis","vaginal dryness dyspareunia menopause","vaginal oestrogen low dose","vaginal moisturiser lubricant","recurrent UTI postmenopausal vaginal oestrogen","prasterone DHEA ospemifene","breast cancer survivor vaginal dryness","aromatase inhibitor vaginal symptoms","urethral caruncle","NAMS 2020 position statement"],
related: ["menopause-adult","dyspareunia-approach","female-sexual-dysfunction","uti-adult","postmenopausal-bleeding","urinary-incontinence-adult","lichen-sclerosus","breast-cancer-adult","premature-ovarian-insufficiency","vulvodynia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Vaginal dryness, dyspareunia, urinary urgency and recurrent UTIs after menopause are GSM — it persists without treatment; exclude infection, lichen sclerosus and malignancy (investigate bleeding), start with lubricants and regular moisturisers, then low-dose vaginal oestrogen (no progestogen needed), with DHEA, ospemifene or systemic HRT as alternatives; in breast cancer survivors, non-hormonal first and shared decisions with oncology.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Dry, sore, urinary.</p></div>
<div><h4>Course</h4><p>Progressive.</p></div>
<div><h4>First</h4><p>Moisturiser.</p></div>
<div><h4>Effective</h4><p>Vaginal oestrogen.</p></div>
<div><h4>UTI</h4><p>Prevents recurrence.</p></div>
<div><h4>Breast Ca</h4><p>Oncologist input.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Women in Bhutan rarely volunteer vaginal or sexual symptoms after menopause — ask directly at NCD and gynaecology visits; vaginal oestrogen cream availability varies, so lubricants/moisturisers and referral to gynaecology at JDWNRH are practical options ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, under-treated condition ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oestrogen loss → epithelial thinning, reduced glycogen and lactobacilli, higher pH.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vaginal oestrogen in breast cancer survivors.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dryness, burning, dyspareunia, urgency, UTIs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Candidiasis, BV, lichen sclerosus, contact dermatitis, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; pH; MSU if urinary symptoms; investigate bleeding.</li></ul>
` },

{ id: "staging", title: "GSM treatment planner", html: `
<p>Tick features: the tool suggests a treatment step.</p>
<div class="calc" data-calc="gsmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise: non-hormonal → vaginal oestrogen → alternatives.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vaginal oestriol/estradiol (low dose); prasterone; ospemifene; ${dr("nitrofurantoin")} for UTI episodes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breast cancer survivors: oncology input.</li><li>Premature ovarian insufficiency: systemic HRT.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent UTIs at 65", "Vaginal oestrogen"],["On letrozole, severe dryness", "Non-hormonal; discuss with oncologist"],["Bleeding on vaginal oestrogen", "Investigate as PMB"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent UTI, sexual dysfunction, prolapse symptoms worse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 months; long-term therapy usually needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postmenopausal vaginal/urinary symptoms", [F.s("Exclude other causes"), F.a, F.d("Mild?"), F.b([["Yes", F.e("Lubricant + moisturiser")], ["No", F.e("Low-dose vaginal oestrogen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking", "Untreated suffering", "Ask routinely"],["Adding progestogen to low-dose vaginal oestrogen", "Unnecessary", "Not needed"],["Stopping treatment early", "Relapse", "Long-term use"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Old name for GSM?", "Atrophic vaginitis.")}
${qa("Intern/MO", "First-line for mild symptoms?", "Lubricants and moisturisers.")}
${qa("Specialist", "Breast cancer survivor approach?", "Non-hormonal first; joint decision with oncologist.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NAMS. 2020 GSM position statement (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32852449/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NAMS/ISSWSH. GSM in breast cancer consensus (2018) (recalled). <a href="https://www.isswsh.org/" target="_blank" rel="noopener">ISSWSH</a></li>
<li id="ref-3">NICE NG23. Menopause (2024) (recalled). <a href="https://www.nice.org.uk/guidance/ng23" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment options, breast cancer data", "<span class='warn'>Search summary</span>", "NAMS 2020"],["Prevalence, progestogen, AI nuance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gsmcalc"]], "qc")}
` }
]
});
