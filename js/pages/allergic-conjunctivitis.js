/* Allergic conjunctivitis (seasonal, perennial, vernal and atopic keratoconjunctivitis) — NEW (batch N-262, 22 Dec 2026). Related: redeye-adult, redeye-child, allergic-rhinitis, eczema, dry-eye, keratoconus, blepharitis, keratitis, asthma-child, eyelid-disorders. Sources: no search run for this topic this batch — content recalled from AAO Preferred Practice Pattern Conjunctivitis (2018/2023), NICE CKS allergic conjunctivitis, ARIA guidelines (allergic rhinoconjunctivitis), EAACI position paper on ocular allergy (Leonardi 2012), and VKC reviews (Bonini), marked. Calculator: allergyeyecalc. */
registerPage({
id: "allergic-conjunctivitis",
title: "Allergic conjunctivitis (seasonal, perennial, vernal and atopic keratoconjunctivitis)",
subtitle: "Itching is the hallmark. Bilateral red, watery eyes with lid swelling, often with allergic rhinitis, asthma or eczema. Types: Seasonal (pollen) and perennial (house dust mite, animal dander, moulds): mild and very common; Vernal keratoconjunctivitis (VKC): boys aged 5–15 in warm climates. Giant \"cobblestone\" papillae under the upper lid, Horner–Trantas dots at the limbus, thick ropy mucus, shield ulcer (sight-threatening). Usually outgrown after puberty; Atopic keratoconjunctivitis (AKC): adults with eczema. Chronic, with scarring, keratoconus, cataract and HSV keratitis risk; Giant papillary conjunctivitis: contact lens wearers; Contact (dermato)conjunctivitis: eye drops (preservatives, neomycin) and cosmetics; Red flags (refer to an ophthalmologist): reduced vision, severe pain or photophobia, corneal involvement (ulcer, opacity), suspected VKC or AKC, unilateral symptoms (think infection or foreign body), no response to treatment. Management (step-wise): Avoid the allergen (keep windows shut in pollen season, wraparound glasses, wash face and hair, dust-mite measures); cold compresses; preservative-free artificial tears; Topical antihistamine or mast-cell stabiliser: dual-acting olopatadine or ketotifen (fastest and best), or sodium cromoglicate (takes 1–2 weeks; use regularly through the season); Oral non-sedating antihistamines (cetirizine, loratadine) if there is rhinitis (may dry the eye). Treat rhinitis with intranasal steroid (also reduces eye symptoms); Topical steroids only under ophthalmology supervision (cataract, glaucoma, HSV risk). Topical ciclosporin or tacrolimus for VKC and AKC; Allergen immunotherapy for severe allergic rhinoconjunctivitis; Avoid vasoconstrictor drops long-term (rebound redness); Eye rubbing promotes keratoconus: advise strongly against it.",
age: "All ages (VKC: children)", specs: ["eye","ent"],
keywords: ["allergic conjunctivitis","itchy eyes","seasonal allergic conjunctivitis","vernal keratoconjunctivitis","cobblestone papillae","Horner Trantas dots","shield ulcer","atopic keratoconjunctivitis","olopatadine ketotifen eye drops","sodium cromoglicate eye drops","eye rubbing keratoconus","topical ciclosporin VKC"],
related: ["redeye-adult","redeye-child","allergic-rhinitis","eczema","dry-eye","keratoconus","blepharitis","keratitis","asthma-child","eyelid-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Itchy, watery, red eyes on both sides with allergy → avoid allergen, cold compresses, lubricants and dual-action drops (olopatadine/ketotifen) or cromoglicate; treat co-existing rhinitis; refer if vision falls, pain/photophobia, corneal involvement, VKC (boys, cobblestones) or AKC; avoid unsupervised steroids and eye rubbing.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Hallmark</h4><p>Itch.</p></div>
<div><h4>Both eyes</h4><p>Usually.</p></div>
<div><h4>Drops</h4><p>Olopatadine.</p></div>
<div><h4>VKC</h4><p>Boys, cobblestones.</p></div>
<div><h4>Steroids</h4><p>Ophthalmologist only.</p></div>
<div><h4>Don't</h4><p>Rub eyes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Pollen seasons (spring blooms, summer grasses) and indoor smoke worsen allergic eye disease in Bhutan; vernal keratoconjunctivitis is seen in children in warmer southern districts — refer to an ophthalmologist for steroid or ciclosporin treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, usually mild; VKC/AKC can threaten sight ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgE-mediated mast-cell degranulation; Th2 chronic inflammation in VKC/AKC.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line agent choice.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Itch, tearing, chemosis, papillae, lid swelling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral/bacterial conjunctivitis, dry eye, blepharitis, keratitis, uveitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; allergy testing if severe or immunotherapy planned.</li></ul>
` },

{ id: "staging", title: "Allergic eye tool", html: `
<p>Tick features: the tool grades severity and suggests treatment or referral.</p>
<div class="calc" data-calc="allergyeyecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoidance, topical antiallergic, refer if severe.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Olopatadine/ketotifen drops; sodium cromoglicate drops; ${dr("cetirizine")} (oral); intranasal steroid for rhinitis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: VKC — monitor for shield ulcer.</li><li>Contact lens wearers: GPC — stop lenses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["10-year-old boy, severe itch, ropy mucus, photophobia", "VKC — urgent ophthalmology"],["Hay fever with itchy eyes", "Olopatadine + intranasal steroid"],["Using steroid drops from pharmacy for months", "Check IOP and cataract — refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shield ulcer, keratoconus, steroid glaucoma/cataract.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Seasonal plans; ophthalmology for VKC/AKC.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy red eyes", [F.s("Bilateral, allergic history?"), F.a, F.d("Red flags (vision, pain, cornea, VKC)?"), F.b([["Yes", F.e("Ophthalmology")], ["No", F.e("Avoidance + dual-action drops")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Unsupervised steroid drops", "Glaucoma, cataract, HSV", "Specialist only"],["Antibiotic drops for allergy", "No benefit, sensitisation", "Recognise itch"],["Ignoring eye rubbing", "Keratoconus", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hallmark symptom?", "Itching.")}
${qa("Intern/MO", "First-line drops?", "Dual-action (olopatadine).")}
${qa("Specialist", "VKC signs?", "Cobblestone papillae, Trantas dots.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO Preferred Practice Pattern: Conjunctivitis (recalled, not searched). <a href="https://www.aao.org/education/preferred-practice-pattern/conjunctivitis-ppp-2023" target="_blank" rel="noopener">AAO</a></li>
<li id="ref-2">NICE CKS: Conjunctivitis — allergic (recalled). <a href="https://cks.nice.org.uk/topics/conjunctivitis-allergic/" target="_blank" rel="noopener">NICE CKS</a></li>
<li id="ref-3">Leonardi A, et al. EAACI ocular allergy position paper (2012) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/23009658/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, treatment, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "allergyeyecalc"]], "qc")}
` }
]
});
