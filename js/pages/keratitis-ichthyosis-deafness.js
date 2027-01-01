/* KID syndrome (keratitis-ichthyosis-deafness) — NEW (batch N-444, 22 Dec 2026). Related: ichthyosis, palmoplantar-keratoderma, hearing-loss, keratitis, corneal-transplant-care, skin-cancer, erythroderma, genetic-counselling, nail-disorders, dry-eye. Sources (search summaries): MedlinePlus Genetics keratitis-ichthyosis-deafness syndrome (GJB2 encoding connexin 26, mostly heterozygous germline missense, usually autosomal dominant; approximately 12 percent developing squamous cell carcinoma including mucous membranes); PubMed 17381453 (disease expression and spectrum of connexin 26 mutations in 14 patients); 10.1111/dth.13507 and the Dermatology Online Journal review (triad of congenital bilateral sensorineural hearing loss, keratitis and palmoplantar keratoderma; approximately 15% carcinoma risk with acral predilection; trichilemmal and squamous cell carcinomas most frequent; p.Ser17Phe linked to severity and tongue carcinoma; complete surgical excision; multidisciplinary dermatology, ophthalmology and otolaryngology care). The misleading name and the actual skin morphology, the progressive vascularising nature of the keratitis and the poor results of transplantation, the importance of early cochlear implantation, the infection burden, the severe neonatal form, and lifelong cancer surveillance recalled, marked. Calculator: kidcalc. */
registerPage({
id: "keratitis-ichthyosis-deafness",
title: "KID syndrome (keratitis-ichthyosis-deafness)",
subtitle: "Reference sources and reviews (via search summary): the condition is caused by mutations in GJB2, which encodes connexin 26, with most cases being heterozygous germline missense mutations and a usually autosomal dominant pattern; the classic triad is keratitis, ichthyosis and hearing loss, described clinically as congenital bilateral sensorineural hearing loss, keratitis and palmoplantar keratoderma; estimates of squamous cell carcinoma risk vary, with one source stating that approximately 12 percent of people develop squamous cell carcinoma which can also involve mucous membranes and another putting it at approximately 15% with acral sites especially affected, while trichilemmal and squamous cell carcinomas are the most frequent skin tumours in these patients, and the p.Ser17Phe variant has been linked to a more severe phenotype with possible higher risk of tongue carcinoma; on management, complete surgical excisions are often recommended for effective management and management requires multidisciplinary care by dermatology, ophthalmology and otolaryngology services, with no specific guidance found on surveillance intervals, margins or adjuvant treatment. Recalled: the practically important point is that the \"ichthyosis\" in the name is misleading — the skin is not truly ichthyotic but shows thickened, well-demarcated verrucous or leathery plaques, most strikingly on the face in a symmetrical perioral and cheek distribution, with a characteristic stippled or grainy palmoplantar keratoderma that looks like the surface of leather, and sparse hair with scarring alopecia, absent or scanty eyebrows and eyelashes; the keratitis is progressive and vascularising rather than episodic, beginning in childhood with photophobia and leading to corneal neovascularisation and blindness in many by adult life, and it does not respond well to corneal transplantation because the recipient cornea keeps vascularising, so early ophthalmological involvement and protection of the ocular surface matter more than surgery; the hearing loss is congenital, profound and bilateral, so early cochlear implantation determines whether the child develops speech; the other recurring clinical problem is infection — these patients have chronic mucocutaneous candidiasis and recurrent bacterial skin and ear infections, so a new crusted plaque may be infection rather than progression, and fungal and bacterial swabs are worth taking before escalating treatment; the lethal variant with keratitis, ichthyosis and deafness in a neonate with erythroderma is a recognised severe form; the imperative for life is skin cancer surveillance, because squamous cell carcinoma arises in the chronic plaques and on mucosa and is the main cause of premature death.",
age: "Newborns, children and adults", specs: ["derm","ent","eye"],
keywords: ["kid syndrome","keratitis ichthyosis deafness","gjb2 connexin 26","vascularising keratitis","stippled palmoplantar keratoderma","congenital profound sensorineural hearing loss with skin disease","chronic mucocutaneous candidiasis","squamous cell carcinoma surveillance"],
related: ["ichthyosis","palmoplantar-keratoderma","hearing-loss","keratitis","corneal-transplant-care","skin-cancer","erythroderma","genetic-counselling","nail-disorders","dry-eye"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with congenital profound deafness, thickened leathery well-demarcated facial plaques, a stippled grainy palmoplantar keratoderma and photophobia with progressive corneal vascularisation has KID syndrome from a GJB2 mutation; the skin is not truly ichthyotic, corneal transplantation does poorly because the cornea keeps vascularising, early cochlear implantation determines speech, and squamous cell carcinoma in chronic plaques is the main cause of premature death.${r(1,2)}</p>
<div class="glance">
<div><h4>Ears</h4><p>Deaf from birth.</p></div>
<div><h4>Skin</h4><p>Leathery plaques.</p></div>
<div><h4>Palms</h4><p>Stippled.</p></div>
<div><h4>Eyes</h4><p>Vascularising.</p></div>
<div><h4>Infection</h4><p>Common.</p></div>
<div><h4>Risk</h4><p>Skin cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the two decisions that change a child's life are early hearing assessment with referral for cochlear implantation, and regular eye review with protection of the ocular surface. A new crusted plaque is often infection rather than disease progression — swab for bacteria and fungi, since chronic candidiasis is common, before escalating treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare GJB2-related ectodermal disorder; usually sporadic dominant ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutant connexin 26 forms leaky hemichannels in skin, cochlea and cornea, disturbing epidermal differentiation, hair cell function and corneal surface maintenance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported carcinoma risk, 12 to 15 per cent.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Congenital bilateral profound sensorineural hearing loss.</li><li>Well-demarcated verrucous or leathery plaques, notably perioral and on the cheeks; stippled palmoplantar keratoderma.</li><li>Progressive vascularising keratitis with photophobia; sparse hair, scarring alopecia, nail dystrophy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Ichthyosis vulgaris or lamellar ichthyosis", "True scaling; no deafness or keratitis"],["Olmsted syndrome", "Periorificial plaques with mutilating keratoderma; normal hearing"],["Hidrotic ectodermal dysplasia", "GJB6; nail and hair changes without keratitis"],["Chronic mucocutaneous candidiasis alone", "No deafness or keratoderma"],["Vohwinkel syndrome with deafness", "Honeycomb keratoderma; GJB2 too, different morphology"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>GJB2 sequencing; audiology with brainstem responses.</li><li>Slit lamp examination and regular ophthalmology review.</li><li>Skin and ear swabs for bacteria and fungi; biopsy of suspicious plaques.</li></ul>
` },

{ id: "staging", title: "KID syndrome tool", html: `
<p>Enter age and note features: the tool sets out surveillance and referrals.</p>
<div class="calc" data-calc="kidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early cochlear implantation to allow speech development.${r(1,2)}</li><li>Ophthalmological care with ocular surface protection; corneal transplantation does poorly because of re-vascularisation.</li><li>Emollients and keratolytics; treat bacterial and fungal infection actively.</li><li>Lifelong skin and mucosal cancer surveillance with complete excision of suspicious lesions.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antifungal and antibacterial treatment is a recurring need; ${dr("fluconazole")} is used for chronic candidiasis under specialist advice.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: a severe erythrodermic form is recognised.</li><li>Adults: carcinoma surveillance including the tongue, especially with severe variants.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New crusted plaque", "Swab for bacteria and fungi before escalating treatment"],["Failing vision", "Protect the ocular surface; transplantation results are poor"],["Non-healing ulcer", "Biopsy promptly for squamous cell carcinoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, deafness with speech failure, recurrent infection, squamous cell carcinoma, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly dermatology with skin surveillance, annual ophthalmology and audiology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Congenital deafness with thickened skin plaques", [F.s("Slit lamp examination; GJB2 sequencing; audiology"), F.a, F.d("Keratitis with keratoderma and deafness?"), F.b([["Yes", F.e("KID syndrome: cochlear implantation, eye care, infection control, cancer surveillance")], ["No", F.e("Other ichthyoses and ectodermal dysplasias")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Expecting true ichthyosis", "Diagnosis missed", "Look for leathery plaques and stippled keratoderma"],["Delaying cochlear implantation", "Speech never develops", "Refer in infancy"],["Treating every plaque as disease", "Infection missed", "Swab first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "GJB2, encoding connexin 26.")}
${qa("Intern/MO", "What kind of keratitis?", "Progressive and vascularising.")}
${qa("Specialist", "What is the main cause of premature death?", "Squamous cell carcinoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Keratitis-ichthyosis-deafness syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/keratitis-ichthyosis-deafness-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">KID syndrome: disease expression and connexin 26 mutations in 14 patients (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/17381453/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, triad, carcinoma risk estimates, multidisciplinary management", "<span class='warn'>Search summary</span>", "MedlinePlus/reviews"],["Skin morphology, nature of the keratitis and transplantation results, implantation timing, infection burden", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kidcalc"]], "qc")}
` }
]
});
