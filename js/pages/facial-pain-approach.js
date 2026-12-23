/* Facial pain: approach and diagnosis — NEW (batch N-264, 22 Dec 2026). Related: trigeminal-neuralgia, tmj-disorders, rhinosinusitis-adult, toothache, giant-cell-arteritis, cluster-headache, postherpetic-neuralgia, glossopharyngeal-neuralgia, burning-mouth-syndrome, salivary-gland-disorders. Sources: no search run for this topic this batch — content recalled from ICHD-3 (2018: trigeminal neuralgia, cluster headache, persistent idiopathic facial pain) and ICOP (International Classification of Orofacial Pain, 2020), EAN guideline on trigeminal neuralgia (2019), EPOS 2020 (sinusitis vs facial pain), BSR GCA guideline (2020), marked. Calculator: facepaincalc. */
registerPage({
id: "facial-pain-approach",
title: "Facial pain: approach and diagnosis",
subtitle: "Facial pain is common and has many sources: teeth, sinuses, jaw joint, nerves, vessels, eyes, ears, salivary glands, or it may be referred (cardiac pain to the jaw). The character, timing and triggers usually point to the diagnosis. Key patterns: Dental (pulpitis, abscess): the commonest. Toothache with hot/cold sensitivity or pain on biting, swelling, fever (abscess: may spread to the face or neck); Acute rhinosinusitis: pressure over cheeks or forehead, worse bending forward, with nasal blockage or discharge after a cold. Chronic \"sinus headache\" without nasal symptoms is usually migraine; Temporomandibular disorder: aching in front of the ear, worse chewing, jaw clicking or locking, bruxism, tender masseter; Trigeminal neuralgia: seconds-long electric-shock pain in V2/V3, triggered by touch, eating or wind, with pain-free intervals. Carbamazepine first line; MRI (exclude MS or tumour, especially if under 40, bilateral, or sensory loss); Post-herpetic neuralgia: after shingles, burning, allodynia; Cluster headache: unilateral orbital or temporal pain, 15–180 minutes, autonomic features (tearing, red eye, rhinorrhoea, ptosis), restless, nocturnal. Oxygen and subcutaneous sumatriptan; Giant cell arteritis: over 50, temporal headache, jaw claudication, scalp tenderness, visual symptoms. Urgent ESR/CRP and steroids; Eye: acute angle-closure glaucoma (red eye, halos, vomiting), uveitis, optic neuritis, orbital cellulitis; Ear: otitis, referred pain from the throat or teeth; Salivary: parotitis or stones (pain with meals); Persistent idiopathic facial pain: daily, poorly localised, deep pain over 2 hours a day for over 3 months, normal examination (diagnosis of exclusion). Amitriptyline; psychological support; Others: burning mouth, glossopharyngeal neuralgia (throat or ear with swallowing), carotidynia, cardiac ischaemia (jaw pain on exertion), malignancy (nasopharyngeal, oral, skull base: numbness, persistent progressive pain, cranial nerve signs); Red flags: age over 50 with new headache or jaw claudication, visual loss, fever with facial swelling or proptosis, numbness or cranial nerve deficits, weight loss, trismus, unilateral nasal obstruction or bloody discharge (tumour), immunosuppression.",
age: "Adults (and adolescents)", specs: ["ent","neuro"],
keywords: ["facial pain approach","face pain causes","toothache versus sinusitis","temporomandibular disorder pain","trigeminal neuralgia electric shock","cluster headache autonomic","giant cell arteritis jaw claudication","persistent idiopathic facial pain","sinus headache migraine","facial numbness red flag","dental abscess facial swelling","referred jaw pain angina"],
related: ["trigeminal-neuralgia","tmj-disorders","rhinosinusitis-adult","toothache","giant-cell-arteritis","cluster-headache","postherpetic-neuralgia","glossopharyngeal-neuralgia","burning-mouth-syndrome","salivary-gland-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Facial pain: think teeth first, then sinuses, jaw joint, nerves (trigeminal neuralgia: seconds-long triggered shocks), cluster headache (orbital, autonomic, 15–180 min), GCA (&gt; 50, jaw claudication — urgent steroids) and eye emergencies; red flags (numbness, cranial nerve signs, visual loss, fever with swelling, weight loss) need urgent imaging or referral.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Dental.</p></div>
<div><h4>Shocks</h4><p>Trigeminal neuralgia.</p></div>
<div><h4>Jaw ache</h4><p>TMD.</p></div>
<div><h4>&gt; 50</h4><p>GCA.</p></div>
<div><h4>Orbital + tears</h4><p>Cluster.</p></div>
<div><h4>Numb</h4><p>Image.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dental abscess is the leading cause of facial pain and swelling in Bhutan — dental units are available at district hospitals; nasopharyngeal carcinoma occurs in the region, so unilateral nasal blockage with facial numbness or ear fullness needs ENT referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pattern recognition solves most cases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Trigeminal innervation; referred and neuropathic mechanisms.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>"Sinus headache" — usually migraine (EPOS).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Character, duration, triggers, autonomic signs, jaw/teeth findings.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>See patterns above.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dental exam/OPG; ESR/CRP (&gt; 50); MRI for neuralgia/red flags; CT sinuses if complicated.</li></ul>
` },

{ id: "staging", title: "Facial pain tool", html: `
<p>Tick features: the tool suggests the likely cause and urgency.</p>
<div class="calc" data-calc="facepaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-specific; urgent pathways for red flags.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("carbamazepine")} (trigeminal neuralgia); ${dr("amitriptyline")} (idiopathic facial pain); ${dr("prednisolone")} (GCA); oxygen/sumatriptan (cluster); antibiotics for dental abscess with spreading infection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young with trigeminal neuralgia: MS — MRI.</li><li>Immunocompromised: fungal sinusitis (mucormycosis).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["68-year-old, temple pain, jaw claudication", "GCA — steroids now, ESR, biopsy/US"],["Shooting pains brushing teeth, 55-year-old", "Trigeminal neuralgia — carbamazepine, MRI"],["Cheek swelling, fever, trismus", "Dental abscess spreading — drain, antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Visual loss (GCA), spreading infection, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Depends on cause; pain clinic for chronic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Facial pain", [F.s("Red flags?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Urgent: GCA/eye/infection/tumour pathway")], ["No", F.e("Teeth → sinus → TMD → neuralgia → headache")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling migraine as sinusitis", "Useless antibiotics", "Look for nasal signs"],["Missing GCA", "Blindness", "ESR/CRP over 50"],["Dental extraction for neuralgia", "Unneeded procedures", "Recognise TN pattern"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Dental.")}
${qa("Intern/MO", "TN first-line drug?", "Carbamazepine.")}
${qa("Specialist", "Cluster duration?", "15–180 minutes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">International Classification of Orofacial Pain (ICOP 2020) (recalled, not searched). <a href="https://journals.sagepub.com/doi/10.1177/0333102419893823" target="_blank" rel="noopener">Cephalalgia</a></li>
<li id="ref-2">Fokkens WJ, et al. EPOS 2020 (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32077450/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Bendtsen L, et al. EAN guideline on trigeminal neuralgia (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31062431/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns, red flags, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "facepaincalc"]], "qc")}
` }
]
});
