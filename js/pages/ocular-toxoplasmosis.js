/* Ocular toxoplasmosis (toxoplasma retinochoroiditis) — NEW (batch N-390, 22 Dec 2026). Related: toxoplasmosis, uveitis, cmv-retinitis, floaters-flashes, hiv-adult, torch-screen-interpretation, cat-scratch-disease, redeye-adult, eye-pain-approach, retinal-detachment. Sources (search summaries): Soheilian et al. RCT 2005 (TMP-SMX vs pyrimethamine-sulfadiazine, 59 patients); PMC4147351 and PMC5716331 reviews (triple therapy standard; 52% adverse events; TMP-SMX prophylaxis level I); AAO Current Insight, Management of ocular toxoplasmosis; intravitreal series (zone 1). Transmission, appearance, treatment indications, steroid rules, pregnancy and HIV considerations recalled, marked. Calculator: otoxcalc. */
registerPage({
id: "ocular-toxoplasmosis",
title: "Ocular toxoplasmosis (toxoplasma retinochoroiditis)",
subtitle: "Randomised trial 2005 and reviews, AAO (via search summary): standard \"classic\" therapy — pyrimethamine + sulfadiazine + oral corticosteroid; trimethoprim-sulfamethoxazole as effective in reducing lesion size and improving acuity in a 59-patient RCT with similar side effects; pyrimethamine-sulfadiazine had the most adverse events (52%) in one comparison; intermittent TMP-SMX prophylaxis reduces recurrence (level I evidence); intravitreal clindamycin or TMP-SMX plus dexamethasone used for zone 1/dense vitritis in small series. Recalled: commonest cause of infectious posterior uveitis worldwide; congenital or acquired (undercooked meat, cat faeces, soil, water); recurrence at edge of old pigmented scar (\"satellite\"); creamy white focal retinochoroiditis with dense vitritis — \"headlight in the fog\"; floaters, blurred vision; treat if lesion threatens macula/optic disc (zone 1), large, severe vitritis, reduced vision, immunocompromised, or newborn; peripheral small lesions in healthy adults may resolve without treatment in 4–8 weeks; steroids only with antiparasitic cover, started after 24–48 h, never alone or periocular depot; folinic acid with pyrimethamine; avoid pyrimethamine in early pregnancy — spiramycin or azithromycin; HIV — large bilateral lesions, may coexist with brain toxoplasmosis; typical course 4–6 weeks.",
age: "All ages (congenital in infants; recurrences in young adults; acquired at any age)", specs: ["eye","id"],
keywords: ["ocular toxoplasmosis","toxoplasma retinochoroiditis","toxoplasma chorioretinitis","headlight in the fog","posterior uveitis toxoplasma","retinochoroiditis","congenital toxoplasmosis eye","toxo eye","floaters retinal scar"],
related: ["toxoplasmosis","uveitis","cmv-retinitis","floaters-flashes","hiv-adult","torch-screen-interpretation","cat-scratch-disease","redeye-adult","eye-pain-approach","retinal-detachment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Floaters and blurred vision with a creamy white patch of retinal inflammation next to an old pigmented scar, under a dense vitreous haze ("headlight in the fog"), is toxoplasma retinochoroiditis — the commonest infectious cause of posterior uveitis; treat (trimethoprim-sulfamethoxazole or pyrimethamine-sulfadiazine, with oral steroid added after 1–2 days) when the lesion is near the macula or optic disc, large, with heavy vitritis or reduced vision, or in immunocompromised people and newborns; never give steroid without antiparasitic cover.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Headlight in fog.</p></div>
<div><h4>Next to</h4><p>Old scar.</p></div>
<div><h4>Treat if</h4><p>Zone 1, severe.</p></div>
<div><h4>Drugs</h4><p>TMP-SMX or P+S.</p></div>
<div><h4>Steroid</h4><p>Only with cover.</p></div>
<div><h4>Prevent</h4><p>TMP-SMX intermittent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, people with floaters and reduced vision should be examined with a dilated fundus at district hospitals with an ophthalmic officer or referred to the ophthalmologists at JDWNRH and regional referral hospitals; ${dr("cotrimoxazole")} is widely available and is a practical first choice, with ${dr("prednisolone")} added by the eye specialist ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Toxoplasma gondii infects about a third of the world's population; eye disease affects a proportion, with recurrences mainly in young adults (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tissue cysts lying dormant in the retina (from congenital or acquired infection) rupture; tachyzoites cause necrotising retinitis with intense inflammation of the adjacent choroid and vitreous; healing leaves a pigmented atrophic scar.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No single regimen is proven best; TMP-SMX matched classic therapy in a small trial, and some specialists treat all lesions while others observe small peripheral ones.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Floaters, blurred vision, photophobia; usually one eye; eye may be white or mildly red.</li><li>Focal creamy white retinitis next to a pigmented scar, dense vitritis.</li><li>Raised intraocular pressure (anterior uveitis) can occur.</li><li>Newborns/infants: scars found on screening, squint, nystagmus, poor vision.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["CMV retinitis", "Low CD4, haemorrhages, little vitritis"],["Acute retinal necrosis", "Rapid peripheral multifocal necrosis, VZV/HSV"],["Syphilis", "Placoid lesions, serology"],["Tuberculous choroiditis", "Choroidal granulomas, TB contacts"],["Toxocariasis", "Child, granuloma, no old scar"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis by dilated fundoscopy; fundus photography.</li><li>Toxoplasma IgG supports (negative result makes it unlikely); IgM if acquired infection suspected.</li><li>Aqueous PCR for atypical cases.</li><li>HIV test; syphilis serology; pregnancy test before treatment in women.</li></ul>
` },

{ id: "staging", title: "Ocular toxoplasmosis tool", html: `
<p>Enter weight and findings: the tool suggests whether to treat and doses.</p>
<div class="calc" data-calc="otoxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat if: zone 1 (near macula or optic disc), lesion over 1 disc diameter, dense vitritis, vision reduced, immunocompromised, newborn, or persistent beyond 1 month.${r(1,2)}</li><li>${dr("cotrimoxazole")} 960 mg twice daily for 4–6 weeks, or pyrimethamine (loading then daily) with sulfadiazine and folinic acid.</li><li>Add ${dr("prednisolone")} 0.5–1 mg/kg/day after 24–48 h of antimicrobials, tapered with them.</li><li>Alternatives: ${dr("azithromycin")}, clindamycin; intravitreal clindamycin with dexamethasone for selected sight-threatening lesions.</li><li>Frequent recurrences near the macula: TMP-SMX 960 mg every 2–3 days long term.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pyrimethamine causes marrow suppression — folinic acid and blood counts; sulfonamides — rash, Stevens–Johnson, kidney crystals (hydration); never periocular depot steroid or steroid alone (fulminant necrosis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid pyrimethamine in first trimester; use azithromycin or spiramycin; specialist and obstetric input.</li><li>HIV: often large or bilateral; check for brain toxoplasmosis; longer treatment and maintenance until immune recovery.</li><li>Infants: congenital toxoplasmosis needs long treatment under specialist care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lesion at fovea, sulfa allergy", "Clindamycin + azithromycin, intravitreal clindamycin; steroid with cover"],["Vision falls after steroid started elsewhere without antibiotic", "Start antiparasitics immediately, ophthalmology"],["Small peripheral lesion in healthy adult", "Observe or treat by shared decision; review in 2 weeks"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Macular scar with permanent central vision loss, optic nerve damage, retinal detachment, choroidal neovascularisation, cataract, glaucoma, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 1–2 weeks until lesion scars (borders sharp, pigmented); educate about recurrence symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floaters + focal retinitis by scar", [F.s("Dilated fundus, IgG, HIV test"), F.a, F.d("Zone 1, large, dense vitritis, immunocompromised?"), F.b([["Yes", F.e("TMP-SMX or P+S, then steroid")], ["No", F.e("Observe or treat; review 2 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid alone for 'uveitis'", "Fulminant retinal necrosis", "Always antiparasitic cover"],["No pregnancy test", "Pyrimethamine teratogenic", "Test first"],["Forgetting folinic acid", "Marrow suppression", "Give with pyrimethamine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic fundus description?", "Headlight in the fog next to a pigmented scar.")}
${qa("Intern/MO", "Practical first-line regimen?", "Trimethoprim-sulfamethoxazole for 4–6 weeks, steroid after 24–48 h.")}
${qa("Specialist", "How to reduce recurrences?", "Intermittent long-term TMP-SMX.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Review of ocular toxoplasmosis treatment (TMP-SMX trial, adverse events, prophylaxis) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4147351" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AAO Current Insight. Management of ocular toxoplasmosis (via search summary). <a href="https://www.aao.org/education/current-insight/management-of-ocular-toxoplasmosis" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Regimens, prophylaxis evidence", "<span class='warn'>Search summary</span>", "RCT/reviews"],["Indications, doses, steroid rules", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "otoxcalc"]], "qc")}
` }
]
});
