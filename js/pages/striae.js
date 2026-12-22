/* Striae (stretch marks) — NEW (batch N-164, 22 Dec 2026). Related: cushing-syndrome, long-term-steroid-therapy, obesity-adult, pregnancy-dermatoses, marfan-ehlers-danlos, acanthosis-nigricans, keloid-scars. Sources (search summaries): StatPearls striae (NBK436005): pregnancy, puberty, obesity, medical conditions and treatments; Cushing/corticosteroids; dermoscopy; biopsy rarely needed. Br J Dermatol 2014 systematic review (PubMed 24125059): topical agents lack efficacy for prevention; few high-quality RCTs; lasers most consistent. Tretinoin 0.1% RCT reduced length/width of early striae (rubrae); 2016 review — Centella asiatica, hyaluronic acid, massage some promise; non-ablative fractional lasers 50–75% improvement. MedlinePlus: tests if not explained by normal changes. Tretinoin avoided in pregnancy/breastfeeding recalled, marked. Calculator: striaecheck. */
registerPage({
id: "striae",
title: "Striae (stretch marks)",
subtitle: "Stretch marks are linear scars in the dermis that appear with pregnancy, puberty, rapid weight change and bodybuilding. Wide purple striae with other features can point to Cushing syndrome or steroid use. They fade from red to white over time. No cream reliably prevents them, and treatments mainly improve early red striae.",
age: "Adolescents, adults, pregnancy", specs: ["derm","endo","obg"],
keywords: ["striae","stretch marks","striae distensae","striae gravidarum","striae rubrae","striae albae","purple striae","steroid striae"],
related: ["cushing-syndrome","long-term-steroid-therapy","obesity-adult","pregnancy-dermatoses","marfan-ehlers-danlos","keloid-scars"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Common with pregnancy, puberty and obesity;${r(1)} topical agents do not prevent them;${r(2)} tretinoin helps early red striae; lasers most consistent.${r(2,3)}</p>
<div class="glance">
<div><h4>Early</h4><p>Red/purple (rubrae).</p></div>
<div><h4>Late</h4><p>White (albae).</p></div>
<div><h4>Worry</h4><p>Wide purple + Cushing signs.</p></div>
<div><h4>Prevent</h4><p>No proven cream.</p></div>
<div><h4>Treat</h4><p>Tretinoin early (not pregnancy).</p></div>
<div><h4>Reassure</h4><p>Fade with time.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Unprescribed topical steroid creams (sold for "fairness" or rashes) are an important cause of striae, thinning and pigment change — ask specifically ${LB.loc()}. Lasers are not available in public services ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to most pregnant women and many adolescents develop striae ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Dermal stretching and hormonal (glucocorticoid) effects disrupt collagen and elastic fibres; genetic factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for oils, creams and massage is weak and conflicting.${r(2,3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Linear bands on abdomen, breasts, hips, thighs, buttocks, upper arms; initially raised red-purple, later flat white and wrinkled.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cushing syndrome/iatrogenic steroids (wide &gt; 1 cm purple striae with proximal weakness, bruising, hypertension), Marfan or hypermobility syndromes, linear focal elastosis.</p>
` },

{ id: "invest", title: "When to investigate", html: `
<ul><li>Purple striae &gt; 1 cm without stretch trigger, with hypertension, diabetes, easy bruising, proximal myopathy, moon face — screen for Cushing.${r(1,4)}</li><li>Marfan features (tall, long fingers, lens dislocation) — referral.</li></ul>
` },

{ id: "staging", title: "Striae checker", html: `
<p>Tick features: the tool flags when to look for Cushing and gives advice.</p>
<div class="calc" data-calc="striaecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; fade over months to years.</li><li>Early red striae: topical tretinoin 0.05–0.1% (not in pregnancy or breastfeeding) ${LB.exp()}.${r(3)}</li><li>Lasers, microneedling (specialist, private).${r(2)}</li><li>Stop unprescribed topical steroids.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Topical tretinoin (plain text); emollients for comfort — no drug prevents striae.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: moisturisers are safe but unproven; avoid retinoids.</li><li>Adolescents: common in growth spurt; screen for steroid misuse in bodybuilders.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen with wide purple striae, weight gain, hypertension", "Screen for Cushing"],["Pregnant woman asks for prevention cream", "Honest: no proven benefit; safe moisturiser ok"],["Striae on face/thighs after 'fairness' cream", "Steroid misuse — stop; counsel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cosmetic and psychological distress; rarely ulceration in severe steroid striae.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not routinely needed; follow up Cushing screening when done.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stretch marks", [F.s("Trigger: pregnancy, puberty, weight, steroids?"), F.a, F.d("Wide purple + systemic signs?"), F.b([["Yes", F.e("Screen for Cushing / steroid misuse")], ["No", F.e("Reassure; tretinoin for early striae (not pregnancy)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Cushing", "Delayed diagnosis", "Look for systemic signs"],["Tretinoin in pregnancy", "Teratogen risk", "Avoid"],["Selling expensive creams as cure", "False hope", "Honest counselling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two common physiological causes?", "Pregnancy and puberty (also rapid weight change).")}
${qa("Intern/MO", "Which striae suggest Cushing?", "Wide (&gt; 1 cm) purple striae with systemic features.")}
${qa("Specialist", "Best evidence treatment?", "Lasers (fractional); tretinoin for early striae.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Striae distensae (NBK436005) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK436005/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Al-Himdani S, et al. Striae distensae: comprehensive review and evidence-based evaluation. Br J Dermatol 2014 (PubMed 24125059) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24125059/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Striae treatment review (PMC5440454) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5440454" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">MedlinePlus. Striae (via search summary). <a href="https://medlineplus.gov/ency/article/003287.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, prevention evidence, treatments", "<span class='warn'>Search summary</span>", "StatPearls/BJD"],["Tretinoin strength, pregnancy avoidance", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "striaecheck"]], "qc")}
` }
]
});
