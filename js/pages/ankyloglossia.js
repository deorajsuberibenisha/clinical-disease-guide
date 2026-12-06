/* Ankyloglossia (tongue-tie) — newborn assessment, breastfeeding link, Kotlow/Coryllos/Hazelbaker, frenotomy indications and aftercare.
   NEW page (batch N-72, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026 (Europe PMC open-access full text):
   - Brzęcka D, Garbacz M, Micał M, Zych B, Lewandowski B. Diagnosis, classification and management of ankyloglossia including its
     influence on breastfeeding. Dev Period Med 2019;23(1):79–87 (PMC8522341): congenital short lingual frenulum limiting tongue
     mobility; newborn prevalence 4.2–10.7%, M:F 3:1; possible links to malocclusion (class III, open bite, mouth-breathing) and
     articulation errors, but not a cause of delayed speech or stuttering (Lalakea & Messner); preventive frenulotomy controversial;
     examination — appearance at rest and moving, elasticity, free tongue length, attachments; normal attachment ~1 cm behind tip;
     heart-shaped tip on lifting; palpate for posterior tie; Kotlow free-tongue classes — normal > 16 mm, I 12–16, II 8–11, III 3–7,
     IV < 3 mm; Coryllos types I–IV (III–IV posterior); Hazelbaker HATLFF — 7 function items, 5 appearance items; 14 perfect function,
     11 acceptable if appearance 10, < 11 impaired; frenotomy if function < 11 and appearance < 8; scores do not clearly predict
     breastfeeding problems; ~80% of tongue-tied newborns breastfeed effectively without surgery (Ricke); operate only when breastfeeding
     difficulty is present; LATCH and IBFAT feeding tools; frenulotomy — scissors, usually no anaesthetic, start at free margin, avoid
     submandibular ducts, gauze pressure, no suture, breastfeed straight after; improvements reported 78% anterior / 91% posterior
     (Pransky); lactation consultant first; preventive frenulotomy for asymptomatic tie not recommended.
   - Smart S, Grant H, Tseng RJ. Beyond surgery: pre- and post-operative care in children with ankyloglossia. Int J Paediatr Dent
     2025;35:318–338 (PMC11788522): prevalence ~7–10% of infants; frenotomy (incision), frenectomy (removal), frenuloplasty
     (lengthening); laser frenectomy increasingly used by paediatric dentists; complications — pain, scarring, infection,
     re-attachment; no standard aftercare regimen; stretching/myofunctional exercises used with limited evidence.
   Bhutan: no STG section; newborn examination at birth (JDWNRH/district hospitals); frenotomy by paediatric surgeon/ENT/dental. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ankyloglossia",
title: "Tongue-Tie (Ankyloglossia)",
subtitle: "A short tight frenulum is common in newborns and most still breastfeed well — cut it only when it causes real feeding problems (nipple pain, poor latch, poor weight gain) after a lactation check; a simple snip in the first weeks needs no stitch",
age: "Newborns, infants, children", specs: ["neo", "paeds", "dental", "ent", "surg"],
keywords: ["tongue tie", "tongue-tie", "ankyloglossia", "short frenulum", "lingual frenulum", "frenotomy", "frenulotomy", "frenectomy", "frenuloplasty", "posterior tongue tie", "breastfeeding tongue tie", "nipple pain newborn", "Hazelbaker", "HATLFF", "Kotlow", "Coryllos", "LATCH score", "heart-shaped tongue"],
related: ["tooth-development-anomalies", "tongue-disorders", "dental-caries", "breastfeeding", "growth-monitoring", "cleft-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Common</h4><p>4–11% of newborns, boys 3:1; most feed normally ${r(1)} ${r(2)}.</p></div>
<div><h4>Look</h4><p>Heart-shaped tip on lifting, tongue cannot reach past gums/lower lip, short free tongue; feel for posterior tie ${r(1)}.</p></div>
<div><h4>Treat if</h4><p>Breastfeeding difficulty — painful nipples, poor latch, clicking, poor weight gain — after lactation support ${r(1)}.</p></div>
<div><h4>Not for</h4><p>Preventive snipping of an asymptomatic tie; delayed speech or stuttering ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Check the frenulum as part of the newborn examination and when mothers report sore nipples or poor feeding; health assistants and nurses should first correct positioning and attachment ${LB.loc()}. Frenotomy is done by paediatric surgeons, ENT or dental surgeons at referral hospitals ${LB.loc()}. Do not allow traditional cutting of the frenulum with unsterile instruments ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Definition", "Congenital short, tight or thick lingual frenulum restricting tongue movement " + r(1) + " " + r(2)],
["Prevalence", "4.2–10.7% of newborns; M:F 3:1 " + r(1)],
["Types", "Anterior (visible, tip-anchored) vs posterior (submucosal, palpable) " + r(1)],
["Breastfeeding", "~80% of tongue-tied babies breastfeed effectively without surgery " + r(1)],
["Procedures", "Frenotomy (incision), frenectomy (removal), frenuloplasty (lengthening) " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>The tongue must extend over the lower gum, cup the nipple and produce front-to-back waves (peristalsis) to transfer milk. A tight frenulum limits lift, extension and lateral movement, so the baby compresses the nipple with the gums — nipple pain, poor milk transfer and clicking. In later childhood tongue posture may influence jaw growth (class III, open bite) and some sounds (t, d, l, r) may be affected, but delayed speech development is not caused by tongue-tie ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Who to operate on", "Only ties with breastfeeding difficulty; no preventive frenotomy " + r(1)],
["Scoring tools", "Kotlow, Coryllos, Hazelbaker — none reliably predicts feeding problems " + r(1)],
["Laser vs scissors", "Laser frenectomy increasingly used; scissors frenotomy simple in newborns " + r(1) + " " + r(2)],
["Post-op exercises", "Widely advised, weak evidence, no standard regimen " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Baby:</b> poor latch, slipping off, clicking, long or frequent feeds, poor weight gain, colic/reflux symptoms ${r(1)}.</li>
<li><b>Mother:</b> nipple pain, cracked or flattened nipples, mastitis ${r(1)}.</li>
<li><b>Exam:</b> heart-shaped tip when lifted, tip cannot pass lower gum/lip, frenulum attached near tip or to alveolar ridge ${r(1)}.</li>
<li><b>Older child:</b> cannot lick lips or touch palate, some articulation errors, gap between lower incisors ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Poor feeding with normal tongue", "Positioning/attachment problem, maternal causes " + LB.exp("BF DDX")],
["Feeding difficulty + nasal regurgitation", "Cleft palate (incl. submucous) " + P("cleft-child", "Cleft")],
["Large tongue", "Macroglossia (hypothyroidism, Beckwith–Wiedemann) " + P("tongue-disorders", "Tongue disorders")],
["Weak suck, hypotonia", "Neuromuscular or syndromic cause " + LB.exp("HYPOTONIA")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Observe a breastfeed (LATCH or IBFAT tools) ${r(1)}.</li>
<li>Measure free tongue (tip to frenulum attachment): Kotlow classes ${r(1)}.</li>
<li>Hazelbaker function and appearance scores ${r(1)}.</li>
<li>Palpate the floor of mouth for a posterior tie (Coryllos III–IV) ${r(1)}.</li>
</ul>
${tbl(["Kotlow class", "Free tongue"], [["Normal", "> 16 mm"], ["I mild", "12–16 mm"], ["II moderate", "8–11 mm"], ["III severe", "3–7 mm"], ["IV complete", "< 3 mm"]])}
` },

{ id: "staging", title: "Hazelbaker / Kotlow tongue-tie score", html: `<div class="calc" data-calc="tonguetie"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>No feeding problem:</b> reassure; no surgery ${r(1)}.</li>
<li><b>Feeding problem:</b> lactation support first — positioning and attachment ${r(1)}.</li>
<li><b>Persistent difficulty with tie:</b> frenotomy — stabilise tongue, cut from free margin with sterile scissors, avoid submandibular ducts, gauze pressure, no suture, breastfeed straight after ${r(1)}.</li>
<li>Older children/thick posterior ties: frenectomy or frenuloplasty (often under anaesthesia), laser in some centres ${r(2)}.</li>
<li>Aftercare: feeding support; stretching exercises optional ${r(2)}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["None routinely", "Newborn frenotomy usually without anaesthetic " + r(1)],
[dr("paracetamol"), "Post-operative pain in older infants/children " + LB.exp("ANALGESIA")],
["Topical anaesthetic", "Effectiveness questioned " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Newborns:</b> frenotomy is quick and simple when indicated ${r(1)}.</li>
<li><b>Bottle-fed:</b> feeding problems less often; same rule — treat only if function impaired ${r(1)}.</li>
<li><b>Older children:</b> speech therapy assessment before surgery for articulation ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Heart-shaped tongue, feeding well", "No surgery " + r(1)],
["Cracked nipples, poor weight gain, Kotlow III", "Lactation review, then frenotomy " + r(1)],
["Parents want snip to prevent speech delay", "Explain: not a cause of delayed speech " + r(1)],
["No visible frenulum but restricted lift", "Palpate posterior tie " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul>
<li>Of the tie: breastfeeding failure, maternal nipple trauma ${r(1)}.</li>
<li>Of surgery: bleeding (usually minor), pain, infection, scarring, re-attachment; duct injury ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review feeding and weight within days after frenotomy ${LB.exp("FU TIMING")}.</li><li>Watch for re-attachment ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected tongue-tie", [F.s("Examine tongue and observe a feed"), F.a, F.d("Feeding difficulty?"), F.a, F.b([["No", F.s("Reassure")], ["Yes", F.s("Lactation support")]]), F.a, F.d("Still difficult with tie?"), F.a, F.b([["Yes", F.s("Frenotomy")], ["No", F.s("Continue support")]]), F.a, F.e("Review feeding and weight")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Snipping every short frenulum", "Unneeded surgery", "Function and feeding decide " + r(1)],
["Missing posterior tie", "Ongoing feeding failure", "Palpate " + r(1)],
["Cutting too deep posteriorly", "Duct injury, bleeding", "Stay near the tongue " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main indication for frenotomy in a newborn?", "Breastfeeding difficulty due to the tie.")}
${qa("Intern/MO", "Kotlow class III free tongue length?", "3–7 mm.")}
${qa("Registrar", "Hazelbaker frenotomy rule?", "Function score < 11 with appearance score < 8.")}
${qa("Specialist", "Does tongue-tie cause delayed speech?", "No — it may affect articulation but not speech development or stuttering.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brzęcka D, Garbacz M, Micał M, Zych B, Lewandowski B. Diagnosis, classification and management of ankyloglossia including its influence on breastfeeding. Dev Period Med 2019;23(1):79–87. <a href="https://europepmc.org/article/PMC/PMC8522341" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Smart S, Grant H, Tseng RJ. Beyond surgery: pre- and post-operative care in children with ankyloglossia. Int J Paediatr Dent 2025;35:318–338. <a href="https://europepmc.org/article/PMC/PMC11788522" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Brzęcka 2019 review", "<span class='pass'>Read</span>", "Full text"],
["Smart 2025 scoping review", "<span class='pass'>Read</span>", "Intro"],
["Follow-up timing, analgesia", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
