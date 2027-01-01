/* Trichothiodystrophy — NEW (batch N-431, 22 Dec 2026). Related: ichthyosis, xeroderma-pigmentosum, hair-loss, brittle-nail-syndrome, photodermatoses, devdelay-child, short-stature, primary-immunodeficiency, cataract, genetic-counselling. Sources (search summaries): MedlinePlus Genetics trichothiodystrophy and ERCC2 (sulphur-deficient brittle hair, absent sweating, photosensitive and non-photosensitive subtypes, ERCC2/ERCC3/GTF2H5); NORD rare disease entry ichthyosis-trichothiodystrophy (incurable, symptom relief, hormone replacement for hypothyroidism or ovarian insufficiency); GeneSkin and DermNet summaries (photoprotection, immunological and haematological surveillance, infection risk); PMC3459585; Wikipedia summary (sun protection in photosensitive forms). Tiger-tail polarising microscopy and reduced cysteine, the PIBIDS/BIDS/IBIDS acronyms, collodion membrane, skeletal and neurological features, the pregnancy history, the absence of increased skin cancer risk despite shared XP genes, and the practical management and mortality pattern recalled, marked. Calculator: ttdcalc. */
registerPage({
id: "trichothiodystrophy",
title: "Trichothiodystrophy",
subtitle: "Reference sources (via search summary): a rare, multisystem, autosomal recessive disorder characterised by sulphur-deficient, short, brittle hair, with many people reporting that they do not sweat; it is classified into photosensitive and non-photosensitive subtypes, and most photosensitive cases involve ERCC2, ERCC3 or GTF2H5; rigorous photoprotection applies to the photosensitive form, while immunological and haematological surveillance is important across the clinically variable spectrum, and patients with photosensitive forms should be provided with sun protection; the disorder is incurable, with management focused on alleviating symptoms and improving quality of life, and hormone replacement may be needed for hypothyroidism or ovarian insufficiency; complications are mostly related to the high risk of acquiring severe and potentially life-threatening infections. Recalled: the hair is the diagnostic key — short, brittle, breaking easily, with an alternating light and dark banding under polarised light known as \"tiger tail\" banding, and amino acid analysis shows reduced cysteine content; the clinical acronym PIBIDS covers photosensitivity, ichthyosis, brittle hair, intellectual impairment, decreased fertility and short stature, with BIDS and IBIDS used for partial forms; other features — collodion membrane at birth, ichthyosis, nail dystrophy, microcephaly, developmental delay, ataxia, cataract, osteosclerosis and osteopenia, recurrent infections with neutropenia, and a maternal pregnancy history of pre-eclampsia, preterm birth and small-for-dates babies; unlike xeroderma pigmentosum, photosensitive trichothiodystrophy does not carry an increased risk of skin cancer even though ERCC2 and ERCC3 are shared XP genes; diagnosis — polarising light microscopy of hair (quick, cheap and decisive), amino acid analysis, gene panel; management — emollients for ichthyosis, gentle hair care with no heat or chemical treatment, sun protection in photosensitive forms, treat infections early with blood count monitoring, check thyroid function and growth, developmental and educational support, ophthalmology for cataract, genetic counselling; mortality in childhood is largely from infection, particularly pneumonia.",
age: "Newborns, children and adults", specs: ["derm","paeds","neuro"],
keywords: ["trichothiodystrophy","brittle hair short stature","tiger tail hair","sulphur deficient hair","pibids","ibids","collodion baby with brittle hair","ercc2 ercc3"],
related: ["ichthyosis","xeroderma-pigmentosum","hair-loss","brittle-nail-syndrome","photodermatoses","devdelay-child","short-stature","primary-immunodeficiency","cataract","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with hair so brittle that it breaks off short, with ichthyosis, small size, developmental delay and repeated chest infections, has trichothiodystrophy — confirmed in minutes by polarising light microscopy of a plucked hair showing alternating light and dark "tiger tail" bands; photosensitive forms share genes with xeroderma pigmentosum but do not carry its skin cancer risk, and the real danger is infection with neutropenia, so blood counts, prompt antibiotic treatment, thyroid checks and developmental support matter more than anything done to the skin.${r(1,2)}</p>
<div class="glance">
<div><h4>Hair</h4><p>Short, brittle.</p></div>
<div><h4>Test</h4><p>Tiger tail bands.</p></div>
<div><h4>Skin</h4><p>Ichthyosis.</p></div>
<div><h4>Growth</h4><p>Short, delayed.</p></div>
<div><h4>Danger</h4><p>Infection.</p></div>
<div><h4>Not</h4><p>Skin cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the diagnosis can be made at district level: pluck a few hairs, mount them and look under a polarising microscope — tiger-tail banding is decisive and needs no genetic test. Then check a blood count and thyroid function, treat chest infections early, and use plain ${dr("paracetamol")} and emollients rather than harsh keratolytics on the skin ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; photosensitive and non-photosensitive subtypes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defects in the TFIIH complex reduce synthesis of cysteine-rich keratin-associated proteins, so hair lacks sulphur cross-links; where the repair function of TFIIH is also affected, photosensitivity appears.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extent of haematological surveillance needed.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short, brittle, sulphur-deficient hair with tiger-tail banding.</li><li>Ichthyosis, nail dystrophy, reduced or absent sweating.</li><li>Short stature, developmental delay, recurrent infection, cataract.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Xeroderma pigmentosum", "Freckling and early skin cancers"],["Netherton syndrome", "Bamboo hair, very high IgE"],["Menkes disease", "Pili torti, low copper and caeruloplasmin"],["Monilethrix", "Beaded hair on microscopy"],["Cockayne syndrome", "Growth arrest with regression, calcification"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Polarising light microscopy of hair; amino acid analysis.</li><li>Blood count (neutropenia), immunoglobulins, thyroid function.</li><li>Gene panel (ERCC2, ERCC3, GTF2H5 and others); eye and developmental review.</li></ul>
` },

{ id: "staging", title: "Trichothiodystrophy tool", html: `
<p>Enter age, neutrophil count and thyroid result: the tool sets out surveillance and care.</p>
<div class="calc" data-calc="ttdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Gentle hair care — no heat, dye or chemical treatment.${r(1,2)}</li><li>Emollients for ichthyosis; sun protection if photosensitive.</li><li>Blood count monitoring; early antibiotics for infection.</li><li>Thyroid and growth checks; developmental and educational support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Hormone replacement may be needed for hypothyroidism or ovarian insufficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: collodion membrane needs humidified care and emollients.</li><li>Pregnancy in carriers: higher rates of pre-eclampsia and preterm birth reported.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent pneumonia", "Blood count, immunoglobulins, early antibiotics"],["Heat intolerance", "Reduced sweating — cooling measures and avoid heat"],["Poor growth", "Thyroid function and nutrition review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe infection, growth failure, visual loss, developmental disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly paediatric, dermatology and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with short, brittle, breaking hair", [F.s("Polarising light microscopy of plucked hairs"), F.a, F.d("Tiger-tail banding present?"), F.b([["Yes", F.e("Trichothiodystrophy: blood count, thyroid, development, sun care")], ["No", F.e("Other hair shaft disorders — monilethrix, pili torti")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as simple dry hair", "Systemic disease missed", "Microscopy is cheap and decisive"],["Warning about skin cancer", "Unnecessary alarm", "Risk is not increased in trichothiodystrophy"],["Ignoring fevers", "Fatal pneumonia", "Check neutrophils, treat early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Microscopy finding?", "Tiger-tail banding under polarised light.")}
${qa("Intern/MO", "Main cause of death?", "Severe infection, especially pneumonia.")}
${qa("Specialist", "Why no skin cancer excess despite XP genes?", "The repair defect differs in type and degree from xeroderma pigmentosum.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Trichothiodystrophy (via search summary). <a href="https://medlineplus.gov/genetics/condition/trichothiodystrophy" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">NORD. Ichthyosis, trichothiodystrophy (via search summary). <a href="https://rarediseases.org/rare-diseases/ichthyosis-trichothiodystrophy/" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sulphur-deficient hair, subtypes and genes, surveillance, infection risk", "<span class='warn'>Search summary</span>", "MedlinePlus/NORD"],["Tiger-tail microscopy, PIBIDS features, practical care, mortality", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ttdcalc"]], "qc")}
` }
]
});
