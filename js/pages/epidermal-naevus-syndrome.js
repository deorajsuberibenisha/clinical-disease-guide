/* Epidermal naevus syndrome — NEW (batch N-443, 22 Dec 2026). Related: naevus-sebaceus, rickets-child, epilepsy-child, developmental-epileptic-encephalopathies, devdelay-child, sturge-weber-syndrome, intellectual-disability-adult, proteus-syndrome, genetic-counselling, cerebral-palsy. Sources (search summaries): PMC5004488 and PMC6908308 reviews of cutaneous-skeletal hypophosphataemia syndrome (association of epidermal and/or melanocytic naevi, mosaic skeletal dysplasia and FGF23-mediated hypophosphataemia from somatic mosaic activating RAS mutations; 45 reports with 51 additional patients; uncertainty of diagnosis in published reports; neither surgical excision nor laser ablation correlating with improved mineral status or quality of life; unresolved question of whether rickets is FGF23-mediated in older reports); PMC3959730 (Schimmelpenning-Feuerstein-Mims with sebaceous naevi and variable neurological, ocular and skeletal features; dependence on mutation timing); SciELO review of hypophosphataemic rickets (FGF23-dependent versus independent forms). The practical need to assess beyond the skin, the neurological and ophthalmological associations and their laterality, the delayed and easily missed phosphate wasting, treatment of the rickets, and long-term tumour surveillance of the naevus recalled, marked. Calculator: enscalc. */
registerPage({
id: "epidermal-naevus-syndrome",
title: "Epidermal naevus syndrome",
subtitle: "Reviews (via search summary): the condition is now usually called cutaneous-skeletal hypophosphataemia syndrome and sits within the epidermal naevus syndrome spectrum, defined by the association of epidermal and/or melanocytic naevi, a mosaic skeletal dysplasia and an FGF23-mediated hypophosphataemia, and caused by somatic mosaic activating RAS mutations, with congenital melanocytic naevi and epidermal naevi including both keratinocytic and sebaceous subtypes arising via post-zygotic activating RAS mutations; Schimmelpenning-Feuerstein-Mims syndrome, which features sebaceous naevi variably associated with neurological abnormalities such as intellectual disability and epileptic seizures as well as ocular and skeletal deformities, is likely due to an early mosaic mutation, and naevus syndromes in general depend on mutation timing during development; a review of the literature identified 45 reports including 51 additional patients whose findings were compatible with the syndrome, noting that diagnosis is uncertain in published reports which have been variably reported as components of epidermal naevus syndromes; one study found that neither surgical excision nor laser ablation correlated with improvement in mineral status or patient-reported quality of life, earlier reports were inconsistent on whether excising a naevus improved phosphate excretion, and since FGF23 assays were not performed in earlier naevus syndrome patients it remains unknown whether the rickets resulted from elevated FGF23 or an alternative substance; FGF23-dependent hypophosphataemic rickets is distinguished from FGF23-independent forms. Recalled: the clinical lesson is that a baby born with a yellow-orange hairless plaque on the scalp or a linear warty streak along the lines of Blaschko is not a purely dermatological problem — the naevus is the visible marker of a mosaic mutation present in other tissues, so the child needs a neurological, ophthalmological, skeletal and biochemical assessment rather than a referral for cosmetic excision alone; the neurological associations, most prominent when the naevus involves the head and face, are seizures that are often focal and drug-resistant, hemimegalencephaly and other cortical malformations, developmental delay and intellectual disability; the ophthalmological associations are lipodermoids, colobomas and choristomas on the side of the naevus; the biochemical association that is most often missed is phosphate wasting with rickets, bone pain and fractures, which can appear years after the skin lesion and which is driven by FGF23 from the lesional tissue, so serum phosphate should be checked at diagnosis and periodically rather than only when a child limps; treatment of the rickets is phosphate with active vitamin D, or burosumab where it is available, while removing the naevus does not reliably correct the phosphate loss; the sebaceous naevus itself carries a small risk of benign and rarely malignant tumours in adult life, so it is followed rather than urgently excised.",
age: "Newborns, children and adults", specs: ["derm","paeds","neuro"],
keywords: ["epidermal naevus syndrome","schimmelpenning","sebaceous naevus with seizures","cutaneous-skeletal hypophosphataemia syndrome","fgf23 rickets with naevus","lines of blaschko naevus","hemimegalencephaly","mosaic ras mutation"],
related: ["naevus-sebaceus","rickets-child","epilepsy-child","developmental-epileptic-encephalopathies","devdelay-child","sturge-weber-syndrome","intellectual-disability-adult","proteus-syndrome","genetic-counselling","cerebral-palsy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A yellow-orange hairless scalp plaque or a warty streak along the lines of Blaschko is the visible marker of a mosaic RAS mutation present in other tissues, so the child needs neurological, eye, skeletal and biochemical assessment, not just a cosmetic referral; phosphate wasting with rickets driven by FGF23 from the lesion appears years later and is the association most often missed, and removing the naevus does not reliably correct it.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>A marker.</p></div>
<div><h4>Brain</h4><p>Seizures.</p></div>
<div><h4>Eyes</h4><p>Same side.</p></div>
<div><h4>Bone</h4><p>Phosphate loss.</p></div>
<div><h4>Check</h4><p>Serum phosphate.</p></div>
<div><h4>Excision</h4><p>Does not fix it.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check a serum phosphate in every child with an extensive epidermal or sebaceous naevus, at diagnosis and periodically — the rickets can appear years after the skin lesion and is treatable with phosphate and ${dr("calcitriol")}. A child with a facial or scalp naevus and seizures needs neurological assessment and imaging, since cortical malformations are common ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Group of mosaic RAS-driven disorders; sporadic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A post-zygotic activating RAS mutation affects skin, brain, eye and bone in the lineages that carry it; lesional tissue secretes FGF23, causing renal phosphate wasting.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether excising the naevus improves phosphate loss.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Epidermal, keratinocytic or sebaceous naevi along the lines of Blaschko.</li><li>Seizures, often focal and drug-resistant; hemimegalencephaly; developmental delay.</li><li>Ipsilateral ocular lipodermoids, colobomas and choristomas; skeletal dysplasia with hypophosphataemic rickets.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Isolated sebaceous naevus", "No extracutaneous features"],["Incontinentia pigmenti", "Blistering then pigmented stages; female, IKBKG"],["Sturge-Weber syndrome", "Port-wine birthmark, leptomeningeal angioma"],["X-linked hypophosphataemia", "No naevus; PHEX variant"],["Tuberous sclerosis", "Hypomelanotic macules, angiofibromas, tubers"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum phosphate, alkaline phosphatase, calcium, renal phosphate handling; FGF23 where available.</li><li>MRI brain and EEG when neurological features are present; ophthalmology review.</li><li>Skeletal survey; RAS variant testing of lesional tissue where available.</li></ul>
` },

{ id: "staging", title: "Epidermal naevus syndrome tool", html: `
<p>Enter phosphate and alkaline phosphatase, and note features: the tool guides assessment and treatment.</p>
<div class="calc" data-calc="enscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat hypophosphataemic rickets with oral phosphate and active vitamin D, or burosumab where available.${r(1,2)}</li><li>Antiseizure treatment; epilepsy surgery assessment in drug-resistant focal epilepsy with a cortical malformation.</li><li>Developmental, educational and ophthalmological support.</li><li>Follow the naevus for benign and rarely malignant tumours; excise for symptoms or cosmesis, not to correct phosphate loss.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Removing the naevus does not reliably improve mineral status; phosphate replacement is needed regardless.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with facial or scalp naevi: highest neurological risk.</li><li>Adults: tumour surveillance of the naevus and continuing bone care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bone pain years after the naevus", "Check phosphate — FGF23-mediated wasting appears late"],["Drug-resistant focal seizures", "Image for hemimegalencephaly and assess for surgery"],["Family asking for excision to cure the rickets", "Explain that excision does not reliably correct phosphate loss"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures and deformity, drug-resistant epilepsy, intellectual disability, visual impairment, naevus tumours.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly with phosphate, growth, seizure and skin review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with an extensive epidermal or sebaceous naevus", [F.s("Serum phosphate and alkaline phosphatase; neurological and eye assessment"), F.a, F.d("Extracutaneous features or phosphate wasting present?"), F.b([["Yes", F.e("Epidermal naevus syndrome: treat rickets, manage epilepsy, multidisciplinary follow-up")], ["No", F.e("Isolated naevus: periodic review including phosphate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as skin only", "Epilepsy and rickets missed", "Assess brain, eye, bone and biochemistry"],["Not repeating the phosphate", "Late rickets missed", "Check periodically"],["Excising to cure the rickets", "False expectation", "Explain and treat with phosphate and active vitamin D"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which mutations underlie it?", "Mosaic activating RAS mutations.")}
${qa("Intern/MO", "Which biochemical abnormality is often missed?", "FGF23-mediated hypophosphataemia.")}
${qa("Specialist", "Does excision correct the phosphate wasting?", "Not reliably.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cutaneous-skeletal hypophosphataemia syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6908308" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Mosaic RAS disease and naevus syndromes (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3959730" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition and genetics, reported series, lack of benefit from excision, FGF23 uncertainty", "<span class='warn'>Search summary</span>", "Reviews"],["Need for multisystem assessment, neurological and ocular associations, late rickets, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "enscalc"]], "qc")}
` }
]
});
