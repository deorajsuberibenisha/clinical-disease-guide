/* Tinea nigra and piedra (superficial mycoses) — NEW (batch N-420, 22 Dec 2026). Related: fungal-skin, melanocytic-naevi, skin-cancer, lentigo-maligna, pediculosis, corynebacterial-skin-infections, hair-loss, invasive-candidiasis, birthmarks, generalised-pruritus. Sources (search summaries): Systematic review of tinea nigra (PMC12028572 — KOH, culture, dermoscopy, 100% resolution ~4 weeks, topical agents); PMC2610305; Tinea nigra salt-and-pepper case (PMC4047756 — butenafine); Adelaide mycology superficial mycoses (Trichosporon white piedra, Piedraia hortae black piedra); UNESP repository; Wikipedia (azoles twice daily 2 weeks — secondary source). Epidemiology, melanoma mimicry, dermoscopy features, scraping, piedra clinical features, differential, shaving, oral therapy, invasive Trichosporon recalled, marked. Calculator: tnpcalc. */
registerPage({
id: "tinea-nigra-and-piedra",
title: "Tinea nigra and piedra (superficial mycoses)",
subtitle: "Reviews (via search summary): tinea nigra — rare superficial infection by Hortaea werneckii producing irregular dark patches, typically palms; non-inflammatory, non-scaling; diagnosis by KOH microscopy, culture, dermoscopy; 100% resolution with ~4 weeks of treatment (systematic review 2025); topical Whitfield ointment, ketoconazole, bifonazole, terbinafine; azoles twice daily ~2 weeks; atypical speckled (\"salt and pepper\") palm macule case treated with butenafine; white piedra — Trichosporon spp.; black piedra — Piedraia hortae (not Hortaea). Recalled: tinea nigra — tropical/coastal, children and young adults, asymptomatic brown-black velvety macule usually single on palm (sole less), slowly enlarging; important mimic of acral melanoma/acral naevus — dermoscopy shows superficial brownish pigmented spicules not following dermatoglyphics (no parallel ridge pattern), scraping removes pigment, KOH shows pigmented branching septate hyphae; avoid unnecessary excision; piedra — firm nodules adherent to hair shaft; black piedra — hard, dark, scalp hair, tropical; white piedra — soft white-beige easily detached nodules on beard, moustache, pubic/axillary hair, temperate; differential — nits (lice), trichomycosis axillaris (bacterial, yellow, axilla — Corynebacterium), hair casts, trichorrhexis nodosa; treatment — cut/shave affected hair (most effective), topical azole shampoo/cream; oral terbinafine/itraconazole for black piedra or recurrence; Trichosporon can cause invasive disease in immunosuppressed.",
age: "All ages (tropical regions)", specs: ["derm","id"],
keywords: ["tinea nigra","piedra","black piedra","white piedra","hortaea werneckii","brown patch on palm","nodules on hair shaft","trichosporon hair"],
related: ["fungal-skin","melanocytic-naevi","skin-cancer","lentigo-maligna","pediculosis","corynebacterial-skin-infections","hair-loss","invasive-candidiasis","birthmarks","generalised-pruritus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painless, flat brown-black velvety patch on the palm (or sole) of a child or young adult from a tropical area may be tinea nigra rather than a melanoma — dermoscopy shows fine superficial pigmented spicules not following the skin ridges, scraping removes pigment, and KOH shows pigmented hyphae; it clears with a topical azole in 2–4 weeks; firm nodules stuck to hair shafts are piedra (black on scalp, white on beard/body hair) — cut or shave the hair and add an azole; if in doubt about an acral pigmented lesion, refer rather than guess.${r(1,2)}</p>
<div class="glance">
<div><h4>Tinea nigra</h4><p>Palm macule.</p></div>
<div><h4>Mimic</h4><p>Acral melanoma.</p></div>
<div><h4>Test</h4><p>KOH, dermoscopy.</p></div>
<div><h4>Treat</h4><p>Topical azole.</p></div>
<div><h4>Piedra</h4><p>Hair nodules.</p></div>
<div><h4>Treat</h4><p>Cut hair.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's warmer southern districts, palm pigmentation in young people may be tinea nigra — confirm with KOH at district lab and treat with ${dr("clotrimazole")} cream twice daily for 2–4 weeks; any irregular, enlarging or changing acral pigmented lesion in an adult needs dermatology review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare superficial mycoses of the tropics (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hortaea werneckii (halophilic, melanised) colonises stratum corneum, especially in hyperhidrotic palms; Piedraia hortae and Trichosporon colonise the hair cuticle forming nodules, without invading living tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of topical agent; role of oral therapy in piedra.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Tinea nigra: asymptomatic, sharply marginated brown-black macule, palm.</li><li>Black piedra: hard dark nodules on scalp hair.</li><li>White piedra: soft pale nodules, beard/genital hair.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acral melanoma", "Parallel ridge pattern, irregular, adult"],["Acral naevus", "Parallel furrow pattern"],["Chemical/dye staining", "Washes off, history"],["Head lice nits", "Attached obliquely, lice present"],["Trichomycosis axillaris", "Yellow concretions, axilla"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy; skin scraping KOH; fungal culture.</li><li>Hair microscopy (KOH) for piedra.</li><li>Biopsy if melanoma cannot be excluded.</li></ul>
` },

{ id: "staging", title: "Superficial mycosis tool", html: `
<p>Enter lesion size and age: the tool helps separate tinea nigra from melanoma risk.</p>
<div class="calc" data-calc="tnpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Tinea nigra: ${dr("clotrimazole")} or other azole cream twice daily 2–4 weeks; keratolytics (Whitfield).${r(1,2)}</li><li>Piedra: cut/shave affected hair; azole shampoo/cream.</li><li>Recurrent black piedra: oral antifungal (specialist).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical agents well tolerated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunosuppressed: Trichosporon can be invasive — evaluate if unwell.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acral pigment, KOH negative", "Dermatology, biopsy"],["Parents refuse hair cutting", "Azole shampoo, longer course"],["Recurrence", "Check contacts, hygiene, oral therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unnecessary excision if misdiagnosed; hair breakage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 4 weeks to confirm clearance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Brown macule on palm", [F.s("Dermoscopy, scrape, KOH"), F.a, F.d("Hyphae on KOH?"), F.b([["Yes", F.e("Tinea nigra: topical azole")], ["No", F.e("Dermatology — exclude melanoma")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excising tinea nigra", "Unnecessary surgery", "KOH first"],["Assuming fungus without KOH", "Missed melanoma", "Test, refer if negative"],["Treating piedra as lice", "No improvement", "Hair microscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Organism of tinea nigra?", "Hortaea werneckii.")}
${qa("Intern/MO", "Main mimic?", "Acral melanoma.")}
${qa("Specialist", "Key piedra treatment?", "Cut/shave hair plus topical azole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Systematic review of tinea nigra (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12028572/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Superficial mycoses (University of Adelaide, via search summary). <a href="https://mycology.adelaide.edu.au/mycoses/superficial/" target="_blank" rel="noopener">Adelaide</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tinea nigra diagnosis/treatment, piedra organisms", "<span class='warn'>Search summary</span>", "Review/mycology"],["Dermoscopy, piedra features, shaving", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tnpcalc"]], "qc")}
` }
]
});
