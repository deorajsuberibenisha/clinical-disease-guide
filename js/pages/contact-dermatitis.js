/* Contact dermatitis (irritant and allergic) including hand eczema — NEW (batch N-271, 22 Dec 2026). Related: eczema, hand-foot-dermatitis, occupational-health, urticaria, photodermatoses, allergy-testing, fungal-skin, paronychia, asteatotic-eczema, ssti-adult. Sources (search summaries): Thyssen JP, et al. ESCD guidelines for diagnosis, prevention and treatment of hand eczema (Contact Dermatitis 2022;86:357–378; approved October 2021; multidisciplinary incl. occupational medicine and patient association); Dickel H, et al. contact dermatitis management review (Allergo J Int 2023): strict avoidance of identified irritant/allergen is the key; symptomatic therapy individualised by eczema stage. Allergen list, patch test details, glove and emollient advice, steroid regimens, alitretinoin/delgocitinib and systemic options recalled, marked. Calculator: contactdermcalc. */
registerPage({
id: "contact-dermatitis",
title: "Contact dermatitis (irritant and allergic) including hand eczema",
subtitle: "Inflammation of the skin caused by external substances. It is a leading occupational skin disease (healthcare workers, cleaners, hairdressers, builders, food handlers, farmers). Irritant contact dermatitis (ICD, about 80%): direct damage from water (\"wet work\"), soaps, detergents, solvents, alkalis, friction. Anyone exposed enough develops it. Dry, chapped, fissured skin, mostly on the hands (web spaces, backs of hands), with burning and stinging; Allergic contact dermatitis (ACD): delayed (type IV) hypersensitivity in sensitised people, appearing 24–72 hours after exposure. Itchy, vesicular eczema matching the site of contact (e.g. earlobes and umbilicus from nickel; feet from shoes; eyelids from nail varnish or cosmetics). Common allergens: nickel, cobalt, chromate (cement), fragrances, preservatives (methylisothiazolinone, formaldehyde releasers), hair dye (PPD; also black henna tattoos), rubber accelerators (gloves), epoxy resins, topical drugs (neomycin, benzocaine, corticosteroids), plants (Parthenium, Compositae, poison ivy), lanolin; Contact urticaria (immediate, e.g. latex) and photoallergic or phototoxic dermatitis (sun-exposed sites); Assessment: a detailed history (occupation, hobbies, cosmetics, products used, improvement on holidays or weekends), distribution of the rash, and atopic history (atopic dermatitis increases the risk of ICD). Patch testing with the European baseline series plus relevant extra series and the patient's own products is the key test for suspected ACD. Exclude tinea (scrapings), psoriasis and scabies. Management (ESCD hand eczema guideline 2022, recalled): Identify and avoid the irritant or allergen (key to success); substitute products; workplace adjustments; Skin protection: appropriate gloves (cotton liners under occlusive gloves; nitrile if latex or rubber allergy), alcohol hand rubs rather than frequent soap and water washing (better tolerated), soap substitutes, frequent emollients (especially after washing and at night); Topical corticosteroids matched to severity and stage (potent for hands for 2–4 weeks, then taper or switch to twice-weekly maintenance); topical calcineurin inhibitors; delgocitinib cream for chronic hand eczema (newer); Severe or chronic hand eczema: phototherapy, alitretinoin (teratogenic), or systemic immunosuppressants (methotrexate, ciclosporin, azathioprine), dupilumab where atopic, under dermatology; Treat secondary infection (impetiginisation); Occupational disease: notification and workplace prevention programmes; education;",
age: "All ages (mostly adults; working age)", specs: ["derm"],
keywords: ["contact dermatitis","irritant contact dermatitis wet work","allergic contact dermatitis nickel","hand eczema occupational","patch testing European baseline series","hair dye PPD allergy black henna","rubber glove allergy","methylisothiazolinone preservative allergy","Parthenium dermatitis","emollients barrier gloves","topical corticosteroid hand eczema","alitretinoin chronic hand eczema"],
related: ["eczema","hand-foot-dermatitis","occupational-health","urticaria","photodermatoses","allergy-testing","fungal-skin","asteatotic-eczema","ssti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Irritant (wet work, soaps) and allergic (nickel, fragrances, preservatives, hair dye, rubber) contact dermatitis often affect the hands; take an occupational and product history, patch test for suspected allergy, avoid the cause, protect skin (gloves, alcohol rubs, soap substitutes, frequent emollients) and use potent topical steroids short-term then maintenance; refer severe/chronic hand eczema.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Irritant.</p></div>
<div><h4>Allergic</h4><p>24–72 h.</p></div>
<div><h4>Test</h4><p>Patch test.</p></div>
<div><h4>Key</h4><p>Avoid cause.</p></div>
<div><h4>Protect</h4><p>Gloves, emollients.</p></div>
<div><h4>Treat</h4><p>Potent steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, irritant hand dermatitis is common in health workers (frequent handwashing), cleaners and farmers; cement dermatitis (chromate) in construction workers and Parthenium weed dermatitis occur — patch testing is limited, so careful history and avoidance trials are key ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, preventable, often occupational ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ICD: barrier damage; ACD: hapten sensitisation, T-cell–mediated delayed reaction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Patch test series; systemic options for chronic hand eczema.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Site-matched eczema, vesicles (ACD), fissures (ICD).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Atopic eczema, pompholyx, psoriasis, tinea, scabies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Patch testing (day 2 and day 4 readings); skin scrapings for fungus.</li></ul>
` },

{ id: "staging", title: "Contact dermatitis tool", html: `
<p>Tick features: the tool suggests irritant vs allergic and a plan.</p>
<div class="calc" data-calc="contactdermcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid, protect, treat inflammation.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical corticosteroids (potent for hands, e.g. betamethasone valerate/clobetasol short-term); emollients; tacrolimus; alitretinoin; ${dr("methotrexate")} (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Healthcare workers: alcohol rubs, emollients, glove choice.</li><li>Children: nickel (belt buckles), fragrances; patch testing possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nurse with chapped hands", "ICD — alcohol rub, emollient, cotton liners"],["Eczema under watch strap and earrings", "Nickel ACD — avoid, patch test"],["Scalp/face swelling after hair dye", "PPD allergy — urgent care, avoid dyes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic hand eczema, job loss, secondary infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 4–6 weeks; dermatology if persistent &gt; 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hand/site dermatitis", [F.s("History: work, products, timing"), F.a, F.d("Suspected allergy?"), F.b([["Yes", F.e("Patch test, avoid allergen, steroid")], ["No", F.e("Irritant — protect, emollient, steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No occupational history", "Missed cause", "Ask about work"],["Weak steroid on hands", "Treatment failure", "Potent short course"],["Latex gloves for rubber allergy", "Persisting ACD", "Nitrile/vinyl"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "Irritant contact dermatitis.")}
${qa("Intern/MO", "Test for allergic CD?", "Patch testing.")}
${qa("Specialist", "Commonest allergen?", "Nickel.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Thyssen JP, et al. ESCD guidelines for hand eczema (2022) (via search summary). <a href="https://arts.units.it/bitstream/11368/3006813/2/Contact%20Dermatitis%20-%202022%20-%20Thyssen%20-%20Guidelines%20for%20diagnosis%20%20prevention%20and%20treatment%20of%20hand%20eczema.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-2">Dickel H, et al. Management of contact dermatitis (Allergo J Int 2023) (via search summary). <a href="https://link.springer.com/article/10.1007/s40629-023-00246-9" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Johansen JD, et al. ESCD guideline for diagnostic patch testing (2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/26179009/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Avoidance principle, guideline scope", "<span class='warn'>Search summary</span>", "ESCD 2022, review"],["Allergens, patch tests, treatment details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "contactdermcalc"]], "qc")}
` }
]
});
