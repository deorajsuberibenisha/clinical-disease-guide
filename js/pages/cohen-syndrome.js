/* Cohen syndrome — NEW (batch N-445, 22 Dec 2026). Related: retinitis-pigmentosa, neutropenia-approach, intellectual-disability-adult, devdelay-child, obesity-child, genetic-counselling, microdeletion-syndromes, kabuki-syndrome, floppy-infant, hearing-loss. Sources (search summaries): GeneReviews Cohen syndrome NBK1482 (PubMed 20301655 — autosomal recessive, biallelic VPS13B variants, diagnosis from suspicious clinical findings plus molecular testing, no published consensus clinical diagnostic criteria, variable features of developmental delay, hypotonia, progressive retinal dystrophy with myopia, acquired microcephaly, joint laxity, truncal obesity and a cheerful disposition); Front Neurosci 2024 mini-review 10.3389/fnins.2024.1431400 and PMC11247020 (neutropenia and retinal degeneration; VPS13B at the Golgi with Golgi fragmentation as a central cellular defect); PMC7325105 (moderate neutropenia in a child; considering the diagnosis in any child with intellectual disability and neutropenia). The triad that should trigger diagnosis, the acquired nature of the microcephaly and the characteristic habitus, the retinal dystrophy as the determinant of independence and the need for early ophthalmology, the benign course of the neutropenia with its dental implications, and the distinction from Prader-Willi syndrome recalled, marked. Calculator: cohencalc. */
registerPage({
id: "cohen-syndrome",
title: "Cohen syndrome",
subtitle: "GeneReviews and reviews (via search summary): the condition is autosomal recessive and arises from biallelic VPS13B variants, the diagnosis resting on suspicious clinical findings plus biallelic pathogenic or likely pathogenic VPS13B variants on molecular testing, with no published consensus clinical diagnostic criteria; variable features include developmental delay, hypotonia, progressive retinal dystrophy with myopia, acquired microcephaly, joint laxity, truncal obesity and a cheerful disposition, while neutropenia and retinal degeneration also appear in a 2024 mini-review; a case report describes moderate neutropenia in a child and suggests considering the condition in any child with intellectual disability and neutropenia; VPS13B localises mainly to the Golgi and Golgi fragmentation is described as a central cellular defect. Recalled: three features together should trigger the diagnosis and are often present long before anyone considers it — a friendly, markedly sociable child with intellectual disability, an unexplained persistent or intermittent neutropenia that is usually mild to moderate and rarely causes severe infection, and progressive night blindness with high myopia that the family may not mention because the child cannot describe it; the head circumference is normal at birth and falls across centiles, so microcephaly is acquired, and the body habitus is characteristic — slender limbs and small hands and feet with truncal obesity developing in mid-childhood, joint laxity and a narrow high-arched palate with prominent upper central incisors; the retinal dystrophy is the feature that determines long-term independence, since it progresses to severe visual impairment by early adult life in most, so annual ophthalmology with electroretinography where available should begin at diagnosis rather than when vision is already lost, and low-vision aids and mobility training matter more than any drug; the neutropenia is usually benign and does not require granulocyte colony-stimulating factor, but it does justify prompt treatment of infections and attention to oral and periodontal health, which is frequently poor; the differential that is most often mistaken is Prader-Willi syndrome, because of the obesity, hypotonia and developmental delay, and the distinguishing features are the neutropenia, the retinal dystrophy, the normal birth weight and the absence of the characteristic hyperphagia.",
age: "Children and adults", specs: ["paeds","eye","neuro"],
keywords: ["cohen syndrome","vps13b","intellectual disability with neutropenia","progressive retinal dystrophy with high myopia","acquired microcephaly","truncal obesity with slender limbs","cheerful sociable disposition","prominent central incisors"],
related: ["retinitis-pigmentosa","neutropenia-approach","intellectual-disability-adult","devdelay-child","obesity-child","genetic-counselling","microdeletion-syndromes","kabuki-syndrome","floppy-infant","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A strikingly friendly child with intellectual disability, an unexplained mild neutropenia and progressive night blindness with high myopia has Cohen syndrome; the microcephaly is acquired rather than congenital, the habitus is truncal obesity with slender limbs and small hands and feet, and the retinal dystrophy — not the neutropenia — is what determines independence, so ophthalmology should start at diagnosis.${r(1,2)}</p>
<div class="glance">
<div><h4>Manner</h4><p>Very sociable.</p></div>
<div><h4>Blood</h4><p>Mild neutropenia.</p></div>
<div><h4>Eyes</h4><p>Night blindness.</p></div>
<div><h4>Head</h4><p>Falls off centiles.</p></div>
<div><h4>Build</h4><p>Slender limbs.</p></div>
<div><h4>Not</h4><p>Prader-Willi.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider this diagnosis in any child with intellectual disability and an unexplained neutropenia, and ask specifically about difficulty seeing at dusk. The neutropenia is usually benign and does not need granulocyte colony-stimulating factor, but infections should be treated promptly and dental care is important. Begin annual eye review at diagnosis, not when vision is already failing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive disorder; commoner where consanguinity is frequent ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of VPS13B, a Golgi protein, causes Golgi fragmentation and disturbed vesicle trafficking, affecting neurons, photoreceptors and granulocyte maturation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No consensus clinical diagnostic criteria exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Developmental delay, hypotonia, intellectual disability with a cheerful sociable disposition.</li><li>Acquired microcephaly; truncal obesity with slender limbs, small hands and feet, joint laxity.</li><li>Progressive retinal dystrophy with high myopia; intermittent or persistent neutropenia; prominent upper central incisors.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Prader-Willi syndrome", "Hyperphagia, neonatal hypotonia with poor feeding, no neutropenia or retinal dystrophy"],["Bardet-Biedl syndrome", "Polydactyly, renal anomaly"],["Alstrom syndrome", "Hearing loss, cardiomyopathy, diabetes"],["Severe congenital neutropenia", "Severe infections; no retinal or developmental features"],["Retinitis pigmentosa alone", "No neutropenia or intellectual disability"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full blood count, repeated — the neutropenia may be intermittent.</li><li>Ophthalmology with refraction and electroretinography where available.</li><li>VPS13B sequencing with deletion and duplication analysis; serial head circumference.</li></ul>
` },

{ id: "staging", title: "Cohen syndrome tool", html: `
<p>Enter age, neutrophil count and refraction: the tool guides testing and surveillance.</p>
<div class="calc" data-calc="cohencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Annual ophthalmology from diagnosis, with low-vision aids and mobility training as vision declines.${r(1,2)}</li><li>Prompt treatment of infections; granulocyte colony-stimulating factor is usually unnecessary.</li><li>Attention to oral and periodontal health, which is frequently poor.</li><li>Developmental, educational and behavioural support; weight and activity advice from mid-childhood.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; care is supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with recurrent infection despite mild neutropenia: reassess for another cause.</li><li>Adults: most have severe visual impairment; plan for independence and employment support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Neutropenia labelled idiopathic for years", "Look for the retinal and developmental features"],["Diagnosed as Prader-Willi", "Check for neutropenia and retinal dystrophy; birth weight is normal here"],["Vision already poor at first presentation", "Start low-vision rehabilitation immediately"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe visual impairment, infection, dental disease, obesity, educational failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual ophthalmology, 6-12-monthly blood count, growth and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with intellectual disability and unexplained neutropenia", [F.s("Repeat full blood count; ophthalmology with refraction; serial head circumference"), F.a, F.d("Retinal dystrophy with myopia and acquired microcephaly?"), F.b([["Yes", F.e("Cohen syndrome: VPS13B testing, annual eye review, supportive care")], ["No", F.e("Other causes of neutropenia and developmental delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating neutropenia in isolation", "Diagnosis missed for years", "Look at the eyes and development"],["Waiting for visual symptoms", "Rehabilitation starts too late", "Annual ophthalmology from diagnosis"],["Giving colony-stimulating factor routinely", "Unnecessary", "Reserve it for recurrent severe infection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "VPS13B.")}
${qa("Intern/MO", "Is the microcephaly congenital?", "No — it is acquired.")}
${qa("Specialist", "What determines long-term independence?", "The progressive retinal dystrophy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Cohen syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1482/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Pathological mechanisms underlying Cohen syndrome, 2024 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11247020/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and diagnostic basis, feature list, neutropenia and retinal findings, cellular mechanism", "<span class='warn'>Search summary</span>", "GeneReviews/review"],["Triggering triad, habitus, eye surveillance timing, dental implications, Prader-Willi distinction", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cohencalc"]], "qc")}
` }
]
});
