/* Blepharophimosis–ptosis–epicanthus inversus syndrome (BPES) — NEW (batch N-396, 22 Dec 2026). Related: ptosis, squint-amblyopia, premature-ovarian-insufficiency, infertility-adult, eyelid-malposition, eyelid-disorders, down-child, cri-du-chat-syndrome, puberty-disorders, amenorrhoea-approach. Sources (search summaries): EyeWiki Blepharophimosis syndrome (surgery timing, amblyopia, type I ovarian follow-up); GeneReviews BPES (NBK1441 — FOXL2 genotype–phenotype); PMC7998575 (amblyopia 41%); NORD BPES overview; StatPearls. Inheritance, four features, compensatory posture, associated findings, frontalis sling, fertility options and counselling recalled, marked. Calculator: bpescalc. */
registerPage({
id: "blepharophimosis-syndrome",
title: "Blepharophimosis–ptosis–epicanthus inversus syndrome (BPES)",
subtitle: "EyeWiki, GeneReviews NBK1441, NORD and reviews (via search summary): FOXL2 variants nearly always give the eyelid phenotype, ovarian effect varies; truncating variants more often type I (with premature ovarian insufficiency), polyalanine expansions type II; surgery timing balances early surgery to prevent deprivation amblyopia against later surgery for reliable ptosis measurement — typical sequence: medial canthoplasty for blepharophimosis, epicanthus inversus and telecanthus at 3–5 years, ptosis correction about a year later; ptosis first if the visual axis is blocked; amblyopia in about 41%; type I — normal menarche then loss of periods before 40; endocrine/gynaecology follow-up for affected girls; hormone replacement; no therapy restores fertility. Recalled: autosomal dominant (often new mutation); four features — narrow horizontal eyelid opening, ptosis, epicanthus inversus (fold from lower lid), telecanthus; chin-up head posture, raised brows (frontalis overaction); also lower lid ectropion, flat nasal bridge, low-set ears; refractive errors, strabismus; frontalis sling for poor levator function; egg donation for fertility; genetic counselling (50% risk to children).",
age: "Newborns and children (lifelong; ovarian follow-up in girls/women)", specs: ["eye","paeds","obg","endo"],
keywords: ["blepharophimosis","bpes","blepharophimosis ptosis epicanthus inversus","foxl2","narrow eyelids baby","congenital ptosis syndrome","epicanthus inversus","telecanthus ptosis","premature ovarian failure eyelids"],
related: ["ptosis","squint-amblyopia","premature-ovarian-insufficiency","infertility-adult","eyelid-malposition","eyelid-disorders","down-child","cri-du-chat-syndrome","puberty-disorders","amenorrhoea-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with very short, narrow eye openings, droopy upper lids, a fold of skin curving up from the lower lid at the inner corner and widely spaced inner corners — often tilting the chin up to see — has BPES, a dominant FOXL2 condition; check vision early (amblyopia affects about 4 in 10), operate on the lids usually at 3–5 years (sooner if the lids cover the pupil), and follow girls for early menopause (type I), which needs hormone replacement and fertility counselling.${r(1,2)}</p>
<div class="glance">
<div><h4>Lids</h4><p>Narrow, droopy.</p></div>
<div><h4>Fold</h4><p>Epicanthus inversus.</p></div>
<div><h4>Gene</h4><p>FOXL2 (dominant).</p></div>
<div><h4>Risk</h4><p>Amblyopia.</p></div>
<div><h4>Surgery</h4><p>3–5 years.</p></div>
<div><h4>Girls</h4><p>Ovarian failure (type I).</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, infants with eyelid abnormalities should be referred to the paediatric eye service at JDWNRH for amblyopia screening and surgical planning; affected girls need gynaecology/endocrine follow-up from adolescence, and families can be offered genetic counselling ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 in 50,000); type I families pass it through males because affected women are often infertile (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>FOXL2 is a transcription factor needed for eyelid muscle development and ovarian granulosa cell maintenance; haploinsufficiency (or altered function) produces eyelid malformations and, in type I, early depletion of ovarian follicles.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact surgical timing is debated: early ptosis repair protects vision, later surgery gives more reliable results.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Blepharophimosis (short horizontal lid opening), ptosis with poor levator function, epicanthus inversus, telecanthus.</li><li>Chin-up head posture, eyebrow elevation.</li><li>Lower lid ectropion, flat nasal bridge, refractive error, strabismus, amblyopia.</li><li>Type I: premature ovarian insufficiency (irregular then absent periods, infertility).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Simple congenital ptosis", "Normal lid width and folds"],["Down syndrome", "Epicanthus (upper lid), other features"],["Fetal alcohol syndrome", "Short palpebral fissures, smooth philtrum, history"],["Ohdo / other blepharophimosis syndromes", "Intellectual disability, other anomalies"],["Myasthenia (later onset)", "Variable ptosis, fatigue"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, refraction, squint and amblyopia assessment; levator function.</li><li>FOXL2 testing (confirms, counselling).</li><li>Girls/women: periods, FSH, AMH, oestradiol; pelvic ultrasound if indicated.</li></ul>
` },

{ id: "staging", title: "BPES tool", html: `
<p>Enter age and findings: the tool gives surgery and follow-up priorities.</p>
<div class="calc" data-calc="bpescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Amblyopia: glasses, patching, monitoring.${r(1,2)}</li><li>Surgery: medial canthoplasty (blepharophimosis, epicanthus, telecanthus) at about 3–5 years, ptosis repair (often frontalis sling) about a year later; ptosis first if the visual axis is blocked.</li><li>Type I: hormone replacement for ovarian insufficiency (bone and heart health); fertility counselling (egg donation, fertility preservation discussion).</li><li>Genetic counselling: 50% transmission risk.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Hormone replacement (oestrogen with progestogen) until the usual age of menopause in women with POI.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with lids covering the pupil: early surgery.</li><li>Adolescent girls: monitor periods; early referral if irregular.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Toddler tilting head back to see", "Urgent eye review, consider early ptosis surgery"],["Woman with BPES and amenorrhoea at 28", "POI work-up, HRT, fertility counselling"],["Parents ask about future children", "Genetic counselling, prenatal options"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Amblyopia, strabismus, exposure keratopathy after surgery, infertility, osteoporosis if POI untreated, psychosocial distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Paediatric eye review every 3–6 months in early years; gynaecology from adolescence for girls.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with narrow, droopy eyelids", [F.s("Vision/amblyopia check"), F.a, F.d("Lids block visual axis?"), F.b([["Yes", F.e("Early ptosis surgery")], ["No", F.e("Canthoplasty 3–5 y, ptosis 1 y later")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for surgery without amblyopia care", "Permanent vision loss", "Early patching/glasses"],["Forgetting ovarian follow-up", "Missed POI, osteoporosis", "Gynaecology in girls"],["No genetic counselling", "Uninformed families", "Offer counselling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene involved?", "FOXL2.")}
${qa("Intern/MO", "Four eyelid features?", "Blepharophimosis, ptosis, epicanthus inversus, telecanthus.")}
${qa("Specialist", "What defines type I?", "Associated premature ovarian insufficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Blepharophimosis syndrome (via search summary). <a href="https://eyewiki.aao.org/Blepharophimosis_Syndrome" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">GeneReviews. Blepharophimosis, ptosis, and epicanthus inversus syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1441/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, surgery timing, amblyopia, type I", "<span class='warn'>Search summary</span>", "EyeWiki/GeneReviews"],["Features, HRT, counselling", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bpescalc"]], "qc")}
` }
]
});
