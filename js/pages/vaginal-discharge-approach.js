/* Vaginal discharge — approach — NEW (batch N-141, 22 Dec 2026). Related: sti-adult, vulvovaginal-candidiasis, pid-adult, cervical-cancer-adult, vulvovaginitis-child, postmenopausal-bleeding, antenatal-care. Sources (search summaries): WHO Guidelines for the management of symptomatic sexually transmitted infections, June 2021 (ISBN 9789240024168): vaginal discharge syndrome including persistent discharge; molecular testing where quality-assured; modified syndromic management elsewhere; separate sections on T. vaginalis, candidiasis, BV (regimens not read this session — standard regimens marked expert). Amsel criteria and pH thresholds (expert). Calculator: vdcheck. */
registerPage({
id: "vaginal-discharge-approach",
title: "Vaginal discharge — approach",
subtitle: "Most abnormal discharge is bacterial vaginosis, candida or trichomonas; cervicitis (gonorrhoea, chlamydia) is less common but causes PID. Use speculum findings, pH and microscopy where possible; WHO syndromic management where tests are not available.",
age: "Adolescents and adults", specs: ["obg","id"],
keywords: ["vaginal discharge","bacterial vaginosis","trichomoniasis","vaginal discharge syndrome","cervicitis","syndromic management","fishy odour discharge"],
related:["sti-adult","vulvovaginal-candidiasis","pid-adult","cervical-cancer-adult","vulvovaginitis-child","postmenopausal-bleeding","antenatal-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Physiological discharge is common. Abnormal discharge is mostly <b>vaginitis</b> (BV, candida, trichomonas); always consider <b>cervicitis</b> and PID. WHO advises lab-based diagnosis where molecular tests exist and modified syndromic management elsewhere.${r(1)}</p>
<div class="glance">
<div><h4>BV</h4><p>Fishy, pH &gt; 4.5.</p></div>
<div><h4>Candida</h4><p>Itch, curdy.</p></div>
<div><h4>Trich</h4><p>Frothy, yellow-green.</p></div>
<div><h4>Cervicitis</h4><p>GC/CT.</p></div>
<div><h4>Partner</h4><p>Trich, GC/CT.</p></div>
<div><h4>Persistent</h4><p>Re-examine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Syndromic management of vaginal discharge is used at BHUs and hospitals under the national STI programme; wet mount microscopy is available at district laboratories ${LB.loc()}. See sti-adult for Bhutan STG regimens ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Discharge", "pH"], [["Physiological", "Clear/white, no odour", "≤ 4.5"],["Bacterial vaginosis", "Thin grey, fishy", "&gt; 4.5"],["Candida", "Thick white, itch, soreness", "≤ 4.5"],["Trichomonas", "Frothy yellow-green, odour, itch", "&gt; 4.5"],["Cervicitis (GC/CT)", "Mucopurulent from cervix, bleeding", "Variable"],["Foreign body (retained tampon)", "Foul", "Variable"],["Cervical cancer", "Bloody, offensive", "Variable"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>BV is loss of lactobacilli with anaerobic overgrowth; candida overgrowth follows antibiotics, diabetes, pregnancy; trichomonas, gonorrhoea and chlamydia are sexually transmitted.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>WHO 2021 recommends molecular testing where possible and modified syndromic management otherwise;${r(1)} syndromic treatment for cervicitis in all women with discharge over-treats ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Colour, odour, itch, dysuria, dyspareunia, abnormal bleeding, pelvic pain.</li><li>Sexual history, new partner, contraception, pregnancy, recent antibiotics, diabetes.</li><li>Speculum: discharge character, cervicitis, foreign body; bimanual for tenderness (PID).</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Fishy odour after sex, no itch", "BV"],["Itch, curdy discharge, after antibiotics", "Candida"],["Frothy, strawberry cervix", "Trichomonas"],["Lower abdominal pain, cervical motion tenderness", "PID"],["Postcoital bleeding", "Cervicitis, cervical cancer"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Vaginal pH (paper); wet mount (clue cells, trichomonads); KOH (hyphae, whiff test).</li><li>NAAT for gonorrhoea/chlamydia/trichomonas where available.${r(1)}</li><li>HIV and syphilis testing offered.</li></ul>
` },

{ id: "staging", title: "Diagnosis tool", html: `
<p>Enter findings: the tool suggests the likely cause and treatment (WHO 2021 approach; criteria/doses expert).</p>
<div class="calc" data-calc="vdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BV: metronidazole 400–500 mg twice daily for 7 days ${LB.exp()}.</li><li>Trichomonas: metronidazole 7 days (or 2 g single dose); treat partners ${LB.exp()}.</li><li>Candida: clotrimazole pessary or fluconazole 150 mg oral ${LB.exp()}.</li><li>Cervicitis/risk: ceftriaxone + doxycycline (or azithromycin); partner treatment — see sti-adult.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("metronidazole")}; ${dr("clotrimazole")}; ${dr("fluconazole")}; ${dr("ceftriaxone")}; ${dr("doxycycline")}; ${dr("azithromycin")} (pregnancy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat symptomatic BV and trichomonas; topical azoles for candida (avoid oral fluconazole) ${LB.exp()}.</li><li>Children: see vulvovaginitis-child; consider abuse with STI.</li><li>Postmenopausal: atrophic vaginitis; bloody discharge needs cancer exclusion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman, fishy discharge, pH 5.5, clue cells", "BV — metronidazole 7 days"],["Recurrent candida 4+ per year", "Check glucose, HIV; suppressive fluconazole"],["Discharge + pelvic pain + fever", "PID — treat, consider admission"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PID, infertility, preterm birth (BV, trichomonas), increased HIV acquisition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return if persisting — re-examine, test, consider resistance or other diagnosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vaginal discharge", [F.s("History, speculum, pH, wet mount"), F.a, F.d("Cervicitis or pelvic tenderness?"), F.b([["Yes", F.e("Treat GC/CT ± PID; partner")], ["No", F.e("Treat BV / candida / trichomonas by findings")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating all as candida", "Missed BV/trich", "pH and microscopy"],["No partner treatment for trich", "Reinfection", "Treat partners"],["Ignoring bloody discharge", "Missed cancer", "Speculum, cervical screening"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "BV pH?", "&gt; 4.5.")}
${qa("Intern/MO", "Partner treatment needed for?", "Trichomonas, gonorrhoea, chlamydia (not BV or candida).")}
${qa("Specialist", "WHO approach without lab?", "Modified syndromic management.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Guidelines for the management of symptomatic sexually transmitted infections. Geneva: WHO; 2021 (via search summary; regimens not re-read). <a href="https://www.who.int/publications/i/item/9789240024168" target="_blank" rel="noopener">who.int</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO 2021", "<span class='warn'>Search summary</span>", "Approach"],["Regimens, criteria", "<span class='warn'>Expert</span>", "Marked; see sti-adult"],["Calculator", "<span class='pass'>Tested</span>", "vdcheck"]], "qc")}
` }
]
});
