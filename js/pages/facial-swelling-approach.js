/* Facial swelling and angioedema: approach — NEW (batch N-243, 22 Dec 2026). Related: hereditary-angioedema, urticaria, anaphylaxis-adult, lip-disorders, salivary-gland-disorders, orbital-cellulitis, dental-caries, ssti-adult, mumps, oncology-emergencies. Sources (search summaries): ACE inhibitor-induced angioedema reviews (PubMed 24565614, 25058867; Springer reviews): bradykinin-mediated; corticosteroids and antihistamines not beneficial; adrenaline/steroid/antihistamine largely ineffective; standard care is ACE inhibitor withdrawal and intubation if needed; icatibant (bradykinin B2 antagonist) case reports (PMC4304034, MJA 2015) but RCT showed no benefit over placebo (PubMed 28552382); insufficient evidence for bradykinin/kallikrein agents; differential for isolated angioedema includes hereditary/acquired C1-INH deficiency, HAE with normal C1-INH, other drugs. Airway assessment, other causes of facial swelling, tests recalled, marked. Calculator: facecalc. */
registerPage({
id: "facial-swelling-approach",
title: "Facial swelling and angioedema: approach",
subtitle: "First: is the airway threatened? Look for tongue or floor-of-mouth swelling, stridor, hoarseness, drooling or difficulty swallowing. If so: senior airway help, and prepare for a difficult airway. Angioedema (non-pitting swelling of lips, eyes, face or tongue): Histaminergic (allergic): with urticaria, itch or anaphylaxis; triggered by food, drugs or stings. Give IM adrenaline if anaphylaxis, plus antihistamine and steroid; Bradykinin-mediated (no urticaria, no itch, slower, lasts 2–5 days): ACE inhibitor angioedema (commonest drug cause, can occur after years of use; more common in people of African descent), hereditary angioedema (family history, abdominal attacks, low C4), acquired C1-inhibitor deficiency (lymphoma). These do not respond to antihistamine, steroid or adrenaline. Stop the ACE inhibitor for good (ARBs carry a small risk). Icatibant or C1-inhibitor concentrate for HAE; evidence for ACEi angioedema is limited. Fresh frozen plasma if nothing else is available; Other facial swelling: Infection: dental abscess (spreading to Ludwig angina: emergency), facial or periorbital cellulitis, orbital cellulitis (proptosis, painful eye movements, reduced vision: emergency), parotitis (mumps, bacterial in dehydrated older people), sinusitis; Salivary stones or tumours; Generalised oedema: nephrotic syndrome (periorbital in the morning), hypothyroidism, SVC obstruction (facial plethora, distended neck veins, arm swelling: malignancy), Cushing; Trauma or fracture, insect bite, contact dermatitis; Tests: C4 (low in HAE or acquired), C1-INH level and function, urinalysis for protein, TFT, CXR or CT for SVC obstruction.",
age: "Adults", specs: ["emerg","medicine","ent"],
keywords: ["facial swelling","angioedema","ACE inhibitor angioedema","bradykinin angioedema","hereditary angioedema C4","histaminergic angioedema urticaria","airway swelling tongue","icatibant","Ludwig angina","orbital cellulitis","parotitis","SVC obstruction facial swelling"],
related: ["hereditary-angioedema","urticaria","anaphylaxis-adult","lip-disorders","salivary-gland-disorders","orbital-cellulitis","dental-caries","ssti-adult","mumps","oncology-emergencies"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Airway first; urticaria/itch = histaminergic (adrenaline if anaphylaxis, antihistamine, steroid); no urticaria = bradykinin (ACE inhibitor, HAE) — does not respond to adrenaline/antihistamine: stop ACE inhibitor permanently, secure airway, C1-INH/icatibant for HAE; also think dental abscess, orbital cellulitis, parotitis, nephrotic, SVC obstruction.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Airway</h4><p>First.</p></div>
<div><h4>Urticaria</h4><p>Histamine.</p></div>
<div><h4>No urticaria</h4><p>Bradykinin.</p></div>
<div><h4>ACE inhibitor</h4><p>Stop forever.</p></div>
<div><h4>HAE</h4><p>Low C4.</p></div>
<div><h4>Infection</h4><p>Dental, orbital.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Enalapril is widely used in Bhutan — ask about it in any angioedema; icatibant and C1-INH concentrate are generally unavailable, so secure the airway early and use fresh frozen plasma at JDWNRH if needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mechanism determines treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mast cell histamine vs bradykinin excess increasing vascular permeability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Icatibant for ACE inhibitor angioedema.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Onset, urticaria, itch, drug history, fever, dental pain, eye signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Allergic, ACEi, HAE, infection, nephrotic, SVC obstruction, hypothyroid.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>C4, C1-INH, urinalysis, TFT.</li><li>Imaging if infection or SVC obstruction suspected.</li></ul>
` },

{ id: "staging", title: "Facial swelling tool", html: `
<p>Tick features: the tool suggests mechanism and actions.</p>
<div class="calc" data-calc="facecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway; mechanism-based treatment.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("cetirizine")}; ${dr("hydrocortisone_iv")}; ${dr("prednisolone")}; ${dr("tranexamic_acid")} (HAE prophylaxis, limited); ${dr("amoxicillin")} (dental infection).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: HAE attacks may change.</li><li>Children: HAE presents in childhood.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tongue swelling on enalapril, no rash", "Airway, stop enalapril, FFP/icatibant if available"],["Lip swelling + urticaria after prawns", "Antihistamine; adrenaline if systemic"],["Fever, trismus, floor of mouth swelling", "Ludwig angina — airway, IV antibiotics, surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Allergy/immunology; document drug allergy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Facial swelling", [F.s("Airway threatened?"), F.a, F.d("Urticaria/itch?"), F.b([["Yes", F.e("Histaminergic: adrenaline if severe")], ["No", F.e("Bradykinin: stop ACEi; check C4")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on antihistamine in ACEi angioedema", "Airway loss", "Airway plan"],["Restarting ACE inhibitor", "Recurrence", "Document"],["Missing orbital cellulitis", "Blindness", "Check eye movements"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ACEi angioedema mediator?", "Bradykinin.")}
${qa("Intern/MO", "HAE screening test?", "C4.")}
${qa("Specialist", "Ludwig angina?", "Floor of mouth infection — airway emergency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACE inhibitor-induced angioedema review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24565614/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Randomized trial of icatibant for ACEi angioedema (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28552382/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ACE inhibitor-induced angioedema review 2014 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25058867/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ACEi mechanism, treatment evidence, differential", "<span class='warn'>Search summary</span>", "Reviews/RCT"],["Airway, infection, other causes, tests", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "facecalc"]], "qc")}
` }
]
});
