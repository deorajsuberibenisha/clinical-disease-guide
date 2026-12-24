/* Natal and neonatal teeth — NEW (batch N-345, 22 Dec 2026). Related: newborn-examination, breastfeeding, nipple-pain-breastfeeding, tooth-development-anomalies, ankyloglossia, oral-health, cleft-child, vitamin-k-deficiency-bleeding, oral-lesions, steatocystoma-multiplex. Sources (search summaries): BDJ 2011 review (sj.bdj.2011.200 — conservative; extraction for aspiration risk, refractory Riga-Fede, supernumerary; smoothing first; premature extraction → crowding); Riga-Fede letter (PMC5224754 — delay extraction to 10 days or give vitamin K); Int Breastfeed J 2018 case (s13006-018-0176-7 — breastfeeding difficulty); PMC6062915; PMC3075983, PMC3533976 (aspiration, ulceration; topical anaesthesia; residual teeth ~9%, curettage); DermNet. Incidence, syndromes recalled, marked. Calculator: nataltcalc. */
registerPage({
id: "natal-teeth",
title: "Natal and neonatal teeth",
subtitle: "Teeth present at birth (natal) or erupting in the first 30 days (neonatal); usually prematurely erupted primary lower incisors (via search summary). Via search summary: Manage conservatively; Extract for mobility with aspiration risk, persistent Riga-Fede ulceration despite smoothing, or a radiographically confirmed supernumerary tooth; Before 10 days of age, give vitamin K first (low-level evidence); Curette the base (residual tooth in about 9%); Premature extraction can cause crowding; Recalled: Incidence about 1 in 2,000–3,500; Associations: cleft lip/palate, Ellis-van Creveld, Hallermann-Streiff, pachyonychia congenita; Breastfeeding difficulty and nipple pain;",
age: "Neonates and infants", specs: ["neo","paeds"],
keywords: ["natal teeth","neonatal teeth","tooth at birth","Riga-Fede disease","sublingual ulcer infant","mobile tooth aspiration","breastfeeding nipple pain tooth","vitamin K before extraction","supernumerary tooth newborn","lower incisor newborn","Ellis-van Creveld","paediatric dentist"],
related: ["newborn-examination","breastfeeding","nipple-pain-breastfeeding","tooth-development-anomalies","ankyloglossia","oral-health","cleft-child","vitamin-k-deficiency-bleeding","oral-lesions","steatocystoma-multiplex"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tooth present at birth or erupting in the first month — usually a lower front tooth — is a natal or neonatal tooth: leave a firm tooth alone, smooth its sharp edge if it ulcerates the tongue (Riga-Fede) or hurts the nipple, and refer to a dentist for extraction only if it is very mobile (aspiration risk), the ulcer persists, or it is an extra tooth on X-ray — giving vitamin K first if the baby is under 10 days old or did not receive it at birth.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Tooth</h4><p>Lower incisor.</p></div>
<div><h4>Firm</h4><p>Leave it.</p></div>
<div><h4>Ulcer</h4><p>Smooth edge.</p></div>
<div><h4>Mobile</h4><p>Extract.</p></div>
<div><h4>Before</h4><p>Vitamin K.</p></div>
<div><h4>Feeding</h4><p>Lactation support.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check the vitamin K record in the newborn's card before any extraction; dental services are at regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 2,000–3,500 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Superficial tooth germ position; hereditary factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of extraction.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Small, yellowish, often mobile tooth; sublingual ulcer; feeding pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Epstein pearls, Bohn nodules, dental lamina cysts, congenital epulis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dental X-ray (primary vs supernumerary) if extraction considered.</li></ul>
` },

{ id: "staging", title: "Natal teeth tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="nataltcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative; extraction when indicated.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_k")} before extraction if under 10 days or not given at birth; topical anaesthetic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dysmorphic features, cleft: syndrome assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Very mobile tooth", "Urgent dental extraction"],["Tongue ulcer, poor feeding", "Smooth edge; then extract if persists"],["Syndromic features", "Genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, ulceration, feeding problems, crowding after extraction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dental review; feeding check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tooth at birth", [F.s("Mobility? ulcer? feeding?"), F.a, F.d("Very mobile?"), F.b([["No", F.e("Keep; smooth if ulcer")], ["Yes", F.e("Vitamin K → extract")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine extraction", "Crowding", "Conservative"],["No vitamin K", "Bleeding", "Check record"],["Ignoring feeding", "Poor weight gain", "Lactation support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Natal vs neonatal?", "At birth vs first 30 days.")}
${qa("Intern/MO", "Tongue ulcer name?", "Riga-Fede.")}
${qa("Specialist", "Before extraction?", "Vitamin K.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BDJ natal teeth review (via search summary). <a href="https://www.nature.com/articles/sj.bdj.2011.200" target="_blank" rel="noopener">BDJ</a></li>
<li id="ref-2">Riga-Fede disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5224754/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Neonatal tooth and breastfeeding (via search summary). <a href="https://link.springer.com/article/10.1186/s13006-018-0176-7" target="_blank" rel="noopener">IBJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Extraction criteria", "<span class='warn'>Search summary</span>", "BDJ"],["Incidence, syndromes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nataltcalc"]], "qc")}
` }
]
});
