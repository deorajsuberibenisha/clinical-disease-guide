/* Extramammary Paget disease — NEW (batch N-402, 22 Dec 2026). Related: vulval-cancer, vulval-intraepithelial-neoplasia, intertrigo, pruritus-ani, anal-cancer, skin-cancer, colorectal-cancer-adult, bladder-cancer, lichen-sclerosus, eczema. Sources (search summaries): PMC6995936, PMC9643171, PMC10918581, PMC9861591, PMC4979531, PMC10556167, PMC7521079 reviews (site distribution, associated malignancy 10–29%, Mohs lower recurrence vs WLE debate, imiquimod series up to 80%); JAAD 2024 Part II (PubMed 38588817 — Mohs, imiquimod, PDT, RT); PubMed 31688232 (treatment and prognosis); 2024 meta-analysis of 135 studies (vulvar more radical surgery). Demographics, appearance, primary vs secondary, CK7/CK20, site-directed work-up, recurrence and prognosis recalled, marked. Calculator: empdcalc. */
registerPage({
id: "extramammary-paget-disease",
title: "Extramammary Paget disease",
subtitle: "Reviews and JAAD 2024 evidence-based review (via search summary): vulva most common site (about 65%), perianal (20%), penoscrotal/groin (14%); associated malignancy estimated 10–29% (adnexal carcinoma, or internal cancers of breast, rectum, bladder, cervix, prostate, skin); once diagnosed, risk-stratify and evaluate for underlying malignancy; surgery is standard — Mohs micrographic surgery may give lower recurrence than wide local excision, though debate continues; imiquimod, photodynamic therapy and radiotherapy are alternatives, imiquimod evidence mostly case series (up to 80% response in vulvar series), thin for perianal disease. Recalled: older adults (60–80), white women more in vulvar, Asian men more penoscrotal; itchy, red, moist, eczema-like plaque with white scale (\"strawberries and cream\"), not responding to steroids or antifungals; primary (intraepithelial adenocarcinoma) vs secondary (spread from rectal/urothelial cancer — perianal often secondary); biopsy (Paget cells, CK7+, CK20 − in primary; CK20+ in secondary rectal/urothelial); work-up — colonoscopy for perianal, cystoscopy for penoscrotal/perineal, cervical/breast screening, CT; high recurrence after surgery (margins often positive); invasive disease and lymph node involvement worsen prognosis.",
age: "Older adults (60–80 years)", specs: ["derm","obg","surg","onc"],
keywords: ["extramammary paget disease","empd","vulval paget disease","perianal paget disease","scrotal paget","itchy red vulva not responding to steroids","chronic genital eczema older woman","paget cells","intraepithelial adenocarcinoma skin"],
related: ["vulval-cancer","vulval-intraepithelial-neoplasia","intertrigo","pruritus-ani","anal-cancer","skin-cancer","colorectal-cancer-adult","bladder-cancer","lichen-sclerosus","eczema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A persistent itchy, red, moist or scaly patch of the vulva, perianal skin, scrotum or groin in an older person that does not clear with steroid or antifungal creams should be biopsied for extramammary Paget disease — a skin adenocarcinoma in situ; once confirmed, look for an associated internal cancer (bowel for perianal, bladder/prostate for penoscrotal, breast/cervix in women), and treat with surgery (Mohs where available) or imiquimod/radiotherapy, with long follow-up for frequent recurrence.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Vulva, perianal.</p></div>
<div><h4>Look</h4><p>Eczema-like.</p></div>
<div><h4>Clue</h4><p>Fails creams.</p></div>
<div><h4>Biopsy</h4><p>Paget cells.</p></div>
<div><h4>Search</h4><p>Internal cancer.</p></div>
<div><h4>Treat</h4><p>Surgery/imiquimod.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, older women often present late with chronic vulval itching; any genital "eczema" not improving after 6 weeks of treatment should be biopsied at a referral hospital, with colonoscopy/cystoscopy as indicated at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; vulvar EMPD accounts for 1–2% of vulval cancers (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Primary disease arises from intraepidermal apocrine-type gland cells; secondary disease represents epidermal spread from an underlying adnexal, rectal or urothelial carcinoma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mohs vs wide excision and the true frequency of associated cancers vary between series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Itching, burning, soreness; well-demarcated red plaque with white scale or erosion.</li><li>Multifocal, often wider than visible.</li><li>Nodule or thickening suggests invasion.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Eczema/contact dermatitis", "Responds to steroids"],["Intertrigo/candida", "Satellite lesions, responds to antifungals"],["Lichen sclerosus", "White atrophic skin"],["Psoriasis", "Other sites"],["VIN/Bowen disease", "Histology"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy (multiple sites if extensive): Paget cells; CK7, CK20, GCDFP-15.</li><li>Site-directed work-up: colonoscopy (perianal), cystoscopy/urine cytology, prostate check, breast and cervical screening.</li><li>CT if invasive or nodal disease suspected.</li></ul>
` },

{ id: "staging", title: "EMPD tool", html: `
<p>Tick the findings: the tool suggests work-up and treatment.</p>
<div class="calc" data-calc="empdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery: Mohs micrographic surgery or wide local excision with margin control.${r(1,2)}</li><li>Non-surgical: topical imiquimod 5%, photodynamic therapy, radiotherapy (unfit or extensive).</li><li>Invasive disease: lymph node assessment, oncology.</li><li>Treat any associated internal malignancy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Imiquimod causes local inflammation and soreness — counsel patients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail older patients: imiquimod or radiotherapy rather than extensive surgery.</li><li>Men: penoscrotal disease — urological evaluation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Vulval itching 1 year, treated as thrush", "Biopsy"],["Perianal EMPD", "Colonoscopy — secondary disease common"],["Recurrence after surgery", "Re-excision, imiquimod or radiotherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, invasion, metastasis, sexual and urinary dysfunction after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term clinical examination (recurrence common, often years later).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent genital/perianal 'eczema'", [F.s("Biopsy"), F.a, F.d("EMPD?"), F.b([["Yes", F.e("Search for internal cancer; Mohs/WLE or imiquimod")], ["No", F.e("Treat dermatosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antifungal/steroid courses", "Delayed diagnosis", "Biopsy if no response"],["No internal cancer search", "Missed rectal/bladder cancer", "Site-directed work-up"],["Single biopsy for extensive disease", "Missed invasion", "Multiple biopsies"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Vulva.")}
${qa("Intern/MO", "Why colonoscopy in perianal EMPD?", "Secondary spread from rectal cancer is common.")}
${qa("Specialist", "Surgical option with lower recurrence?", "Mohs micrographic surgery.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Extramammary Paget disease Part II: evidence-based management, JAAD 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38588817/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Extramammary Paget disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6995936" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sites, associated cancer, surgery, imiquimod", "<span class='warn'>Search summary</span>", "Reviews/JAAD"],["Appearance, immunostains, work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "empdcalc"]], "qc")}
` }
]
});
