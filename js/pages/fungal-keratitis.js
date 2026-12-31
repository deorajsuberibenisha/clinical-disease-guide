/* Fungal keratitis — NEW (batch N-374, 22 Dec 2026). Related: keratitis, eye-injury, eye-pain-approach, allergic-conjunctivitis, dm-adult, orbital-cellulitis, endophthalmitis, herpes-zoster-ophthalmicus, cataract, uveitis. Sources (search summaries): Mycotic Ulcer Treatment Trial I & II (EyeWiki; PMC3769211, PMC6044431 — natamycin 5% vs voriconazole 1%, Fusarium; oral voriconazole no benefit); Br J Ophthalmol natamycin vs voriconazole India; AAO Editors' Choice (Fusarium more responsive to natamycin). Risk factors, signs, diagnosis, Candida, steroids, surgery recalled, marked. Calculator: fkcalc. */
registerPage({
id: "fungal-keratitis",
title: "Fungal keratitis",
subtitle: "MUTT I (368 patients, smear-positive filamentous keratitis): topical natamycin 5% gave better clinical and microbiological outcomes than voriconazole 1%, mostly in Fusarium; voriconazole should not be used alone for filamentous keratitis; MUTT II: oral voriconazole added nothing to topical natamycin; topical voriconazole as an adjunct when natamycin fails (EyeWiki, MUTT papers; via search summary). Recalled: common in tropical agricultural settings after plant/vegetable trauma (paddy harvest); also contact lenses, topical steroids, diabetes; feathery-edged infiltrate, satellite lesions, hypopyon, slow onset; corneal scraping for KOH/calcofluor smear and culture before treatment; natamycin hourly then taper over weeks; Candida — amphotericin or voriconazole; avoid steroids; cycloplegic for pain; therapeutic keratoplasty for perforation; treat for several weeks;",
age: "Adults, especially farmers", specs: ["eye"],
keywords: ["fungal keratitis","fungal corneal ulcer","mycotic keratitis","Fusarium keratitis","Aspergillus keratitis","natamycin","voriconazole eye drops","corneal ulcer vegetable trauma","satellite lesions","keratomycosis","MUTT trial"],
related: ["keratitis","eye-injury","eye-pain-approach","allergic-conjunctivitis","dm-adult","orbital-cellulitis","endophthalmitis","herpes-zoster-ophthalmicus","cataract","uveitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful red eye with a fluffy grey-white corneal ulcer, feathery edges and small satellite spots, usually days to weeks after an injury with plant material (rice harvesting, a twig) or misuse of steroid eye drops, is likely fungal keratitis; scrape the ulcer for KOH smear and culture, start natamycin 5% drops hourly (not voriconazole alone for filamentous fungi), never give steroid drops, add atropine for pain, and refer urgently — treatment lasts weeks and some eyes need a corneal graft.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Plant injury.</p></div>
<div><h4>Look</h4><p>Feathery, satellites.</p></div>
<div><h4>Test</h4><p>Scrape, KOH.</p></div>
<div><h4>Treat</h4><p>Natamycin 5%.</p></div>
<div><h4>Never</h4><p>Steroid drops.</p></div>
<div><h4>Severe</h4><p>Graft.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, corneal ulcers after paddy and maize harvest injuries are common in rural districts; ask about plant trauma and over-the-counter steroid drops, and refer to an eye unit (JDWNRH, regional hospitals) for scraping and natamycin ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to half of corneal ulcers in tropical low-income settings are fungal (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Filamentous fungi (Fusarium, Aspergillus) enter through epithelial defects; Candida in compromised corneas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of repeated epithelial scraping and of topical voriconazole as adjunct.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain, redness, photophobia, reduced vision, slower onset than bacterial.</li><li>Dry, raised, feathery infiltrate; satellite lesions; endothelial plaque; hypopyon.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacterial keratitis, Acanthamoeba, herpes simplex keratitis, sterile ulcer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Corneal scraping: KOH/calcofluor or Gram stain, culture (SDA), sensitivities.</li><li>Confocal microscopy if available; glucose.</li></ul>
` },

{ id: "staging", title: "Keratitis tool", html: `
<p>Enter findings: the tool gives the likely organism and plan.</p>
<div class="calc" data-calc="fkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Natamycin 5% hourly day and night for 48–72 h, then taper; continue weeks until healed.${r(1,2)}</li><li>Add topical voriconazole if worsening; Candida — amphotericin/voriconazole.</li><li>Stop steroids; cycloplegic (atropine).</li><li>Worsening/perforation: therapeutic keratoplasty.</li><li>Control diabetes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Natamycin 5% (specialist supply); ${dr("atropine")} 1% drops; ${dr("fluconazole")} oral has limited role; ${dr("moxifloxacin")} drops if mixed infection suspected.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Contact lens wearers: also consider Pseudomonas, Acanthamoeba.</li><li>Children: same approach; examination under anaesthesia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rice farmer, ulcer with satellites", "Scrape, natamycin"],["Worse on steroid–antibiotic drops", "Stop steroid; scrape for fungus"],["Impending perforation", "Glue/graft — urgent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, endophthalmitis, scarring, blindness, loss of eye.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily at first, then every 2–3 days until improving; weeks of treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Corneal ulcer", [F.s("History of plant trauma? Scrape"), F.a, F.d("Fungal on KOH?"), F.b([["Yes", F.e("Natamycin 5% hourly")], ["No", F.e("Treat as bacterial; review culture")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid drops for red eye", "Fungus spreads", "No steroids without diagnosis"],["Voriconazole alone for Fusarium", "Worse outcome", "Natamycin first"],["Stopping when pain improves", "Relapse", "Treat weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical history?", "Plant/vegetable injury.")}
${qa("Intern/MO", "First-line drop for filamentous keratitis?", "Natamycin 5%.")}
${qa("Specialist", "MUTT I finding?", "Natamycin better than voriconazole, especially Fusarium.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki — Mycotic Ulcer Treatment Trial 1 & 2 (via search summary). <a href="https://eyewiki.aao.org/Mycotic_Ulcer_Treatment_Trial_1_%26_2" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">MUTT I, JAMA Ophthalmol (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3769211/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Natamycin vs voriconazole", "<span class='warn'>Search summary</span>", "MUTT"],["Signs, diagnosis, steroids, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fkcalc"]], "qc")}
` }
]
});
