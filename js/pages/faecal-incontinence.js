/* Faecal (bowel) incontinence — adults. NEW disease (batch N-62, 6 Dec 2026).
   Sources read: Merck Manual Professional, Fecal Incontinence (Parswa Ansari, full review Jan 2025: causes spinal cord disease, congenital,
   trauma, prolapse, diabetes, dementia, impaction, inflammation, tumours, obstetric injury, sphincter surgery; exam of sphincter and perianal
   sensation, exclude mass/prolapse; endoanal ultrasound, MRI, manometry; bowel programme — fluid, bulk, toilet routine, glycerin or bisacodyl
   suppository or phosphate enema; low-residue diet and loperamide; perineal exercises; biofeedback (64–89% respond); sphincter repair,
   sacral nerve stimulation, colostomy). MedlinePlus 003135 Bowel incontinence (causes incl. chronic constipation, impaction, laxative
   overuse, childbirth; food triggers; fibre 30 g/day, psyllium; bowel retraining; pads; surgery options). NEML 2025. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "faecal-incontinence",
title: "Faecal (Bowel) Incontinence",
subtitle: "Involuntary loss of stool is common, hidden and treatable. Look for impaction with overflow, diarrhoea, sphincter injury from childbirth and nerve disease; most people improve with a bowel programme, fibre and pelvic floor training.",
age: "Adults (especially older women)", specs: ["gi", "surg", "obg", "medicine"],
keywords: ["faecal incontinence", "fecal incontinence", "bowel incontinence", "soiling", "leaking stool", "overflow diarrhoea", "obstetric anal sphincter injury", "biofeedback", "sacral nerve stimulation"],
related: ["rectal-prolapse", "constipation-adult", "spinal-injury-adult", "ibs-adult", "nutrition-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Faecal incontinence is involuntary defecation; the diagnosis is clinical and treatment starts with a bowel management programme and perineal exercises ${r(1)}.</p>
<div class="glance">
<div><h4>Ask</h4><p>People rarely volunteer it — ask directly ${r(2)}.</p></div>
<div><h4>Common causes</h4><p>Impaction with overflow, diarrhoea, childbirth injury, nerve disease, dementia ${r(1, 2)}.</p></div>
<div><h4>First line</h4><p>Regular toilet routine, fluids, fibre (about 30 g/day), pelvic floor exercises ${r(1, 2)}.</p></div>
<div><h4>Next</h4><p>Biofeedback (64–89% respond); surgery if needed ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${D("glycerin-suppository", "Glycerin")} 4 g suppositories are on the NEML; loperamide and bulk laxatives are not listed. Ask women about incontinence after difficult deliveries — sphincter injuries are often missed.</p>${LB.loc()}`)}
` },
{ id: "overview", title: "Causes", html: `${tbl(["Group", "Examples"], [
["Bowel", "Chronic constipation and faecal impaction (overflow), severe diarrhoea, laxative overuse, inflammation, tumours " + r(1, 2)],
["Sphincter", "Obstetric injury, anal surgery, trauma, rectal prolapse, severe haemorrhoids " + r(1, 2)],
["Nerves", "Spinal cord disease, diabetes, dementia, not sensing the urge " + r(1, 2)],
["Congenital", "Anorectal malformations " + r(1)]
])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Continence", [F.s("Rectum, sphincters, pelvic floor and nerves work together"), F.a, F.e("Failure of any part → leakage")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree; MedlinePlus adds diet triggers (caffeine, alcohol, dairy in lactose intolerance, fatty or spicy foods, sugar alcohols) ${r(2)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Point", "Detail"], [["Type", "Urge (cannot reach the toilet) or passive soiling"], ["History", "Childbirth, surgery, bowel habit, diet, medicines, neurological symptoms " + r(1, 2)], ["Examination", "Sphincter function, perianal sensation, rectal mass, prolapse " + r(1)]])}
<h3>The typical patient</h3><p>An 80-year-old man in a nursing home leaks liquid stool several times a day. Rectal examination finds hard impacted stool: this is overflow. Clear the impaction with an enema, then a regular toilet routine after meals and enough fluid ${r(1, 2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Overflow from impaction", "Hard stool on rectal exam"], ["Infective diarrhoea", "Acute, fever"], ["Rectal cancer", "Mass, bleeding, weight loss " + r(1)]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical evaluation including rectal examination ${r(1)}.</li><li>Endoanal ultrasound, pelvic MRI, anorectal manometry where available ${r(1)}.</li><li>Colonoscopy if bowel habit has changed or bleeding ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Treatment planner", html: `<div class="calc" data-calc="fiplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol>
<li>Treat the cause: clear impaction, treat diarrhoea ${r(1, 2)}.</li>
<li>Bowel programme: adequate fluid and fibre (about 30 g/day), toilet after meals, a customary stimulant such as coffee; glycerin or bisacodyl suppository or phosphate enema to empty the rectum at set times ${r(1, 2)}.</li>
<li>Avoid trigger foods ${r(2)}.</li>
<li>If stools remain frequent: low-residue diet and loperamide ${r(1)}.</li>
<li>Perineal (pelvic floor) exercises; biofeedback before surgery — 64–89% respond ${r(1)}.</li>
<li>Surgery: sphincter repair, sacral nerve stimulation, colostomy as last resort ${r(1, 2)}.</li>
<li>Pads and skin care meanwhile ${r(2)}.</li>
</ol>` },
{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "NEML 2025"], [[D("glycerin-suppository", "Glycerin suppository"), "4 g — listed"], [D("loperamide", "Loperamide"), "Not listed"], [D("lactulose", "Lactulose"), "Listed (constipation)"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Women after childbirth: sphincter injury ${r(1, 2)}.</li><li>People with dementia or immobility: prompted toileting after meals ${r(2)}.</li><li>Children with soiling: usually constipation (encopresis) — see constipation-child ${r(2)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Soiling 6 months after a forceps delivery", "Examine sphincter; endoanal ultrasound; pelvic floor training"], ["Leakage with a prolapse", "See Rectal prolapse"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Skin breakdown, urinary infection, social isolation, depression.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Bowel diary; review response to the programme in 4–8 weeks ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Faecal incontinence", [F.s("History + rectal exam"), F.a, F.b([["Impaction", F.e("Clear, then routine")], ["Diarrhoea", F.e("Treat cause; low residue")], ["Sphincter / nerve", F.ok("Exercises, biofeedback, surgery")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Giving loperamide for overflow", "Clear the impaction"], ["Not asking", "Ask every older adult and postnatal woman"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Liquid stool leakage in a bedbound patient — first step?", "Rectal examination for impaction with overflow.")}${qa("Specialist", "Response rate to biofeedback?", "About 64–89% (Merck).")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Ansari P. Fecal Incontinence. Merck Manual Professional Version, full review January 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/fecal-incontinence" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Bowel incontinence (article 003135). <a href="https://medlineplus.gov/ency/article/003135.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["Follow-up interval", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
