/* Corneal transplant (keratoplasty): care and graft rejection — NEW (batch N-394, 22 Dec 2026). Related: keratoconus, keratitis, cataract-surgery-aftercare, glaucoma, endophthalmitis, dry-eye, uveitis, herpes-zoster-ophthalmicus, cataract, eye-injury. Sources (search summaries): EyeWiki Corneal allograft rejection and failure (signs by frequency, endothelial rejection, 2-month failure rule, steroid regimens, abrupt withdrawal); PMC7042259 Eye review (prophylaxis and treatment, ciclosporin trial 12%); PMC9290782 Curr Opin Ophthalmol 2021 (tacrolimus, anti-VEGF); NBK519043. Graft types, indications, RSVP mnemonic (not found in search — widely used teaching), risk factors, other complications recalled, marked. Calculator: ktxcalc. */
registerPage({
id: "corneal-transplant-care",
title: "Corneal transplant (keratoplasty): care and graft rejection",
subtitle: "EyeWiki corneal allograft rejection and failure, Eye literature review and 2021 Curr Opin Ophthalmol review (via search summary): rejection signs from most to least common — corneal oedema, keratic precipitates on the graft (not host), vascularisation, stromal infiltrates; endothelial rejection is the commonest (about half of episodes), from about 6 weeks to 2 years or later; donor endothelial cells lost in rejection cannot regenerate; graft failure if signs do not clear within 2 months of treatment; topical steroids are mainstay for acute rejection and prophylaxis in high-risk eyes; severe endothelial rejection — hourly prednisolone acetate 1% plus systemic steroid; sudden stopping of steroid drops is a main cause of graft failure; topical ciclosporin mixed; tacrolimus and anti-VEGF promising in high-risk eyes. Recalled: types — penetrating keratoplasty (PK, full thickness), DALK (anterior lamellar, keratoconus), DSAEK/DMEK (endothelial, for Fuchs dystrophy/bullous keratopathy); indications — keratoconus, Fuchs, scarring after infection/trauma, bullous keratopathy, perforation; patient warning \"RSVP\" — Redness, Sensitivity to light, Visual loss, Pain → same-day review; high-risk — vascularised host, previous rejection, large graft, infection, children; other problems — graft infection (suture abscess), loose sutures, raised pressure (steroid response), astigmatism, wound dehiscence after trauma; long-term steroid drops often continued at low dose for PK.",
age: "Children and adults after corneal transplant", specs: ["eye"],
keywords: ["corneal transplant","keratoplasty","graft rejection eye","corneal graft","penetrating keratoplasty","dmek","dsaek","dalk","rsvp eye","failed corneal graft","loose corneal suture"],
related: ["keratoconus","keratitis","cataract-surgery-aftercare","glaucoma","endophthalmitis","dry-eye","uveitis","herpes-zoster-ophthalmicus","cataract","eye-injury"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anyone with a corneal transplant who develops a red eye, light sensitivity, blurred vision or pain ("RSVP") may be rejecting the graft and needs to be seen by the eye team the same day: early intensive steroid drops can save the graft, while delay destroys donor endothelial cells that never grow back; never stop a transplant patient's steroid drops suddenly, and look for loose sutures and infection.${r(1,2)}</p>
<div class="glance">
<div><h4>RSVP</h4><p>Red, photophobia, vision, pain.</p></div>
<div><h4>Commonest</h4><p>Endothelial rejection.</p></div>
<div><h4>Sign</h4><p>Graft oedema, KPs.</p></div>
<div><h4>Treat</h4><p>Hourly steroid drops.</p></div>
<div><h4>Never</h4><p>Stop drops suddenly.</p></div>
<div><h4>Also</h4><p>Suture infection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, corneal transplants are done at JDWNRH (donor corneas may be imported); patients from districts must be taught RSVP and given a contact number, and any health worker seeing a red painful eye in a graft patient should refer the same day rather than starting antibiotics alone ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Corneal grafts are the most common tissue transplant; rejection occurs in a minority, more in high-risk eyes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The cornea is normally "immune privileged" (no vessels, few antigen-presenting cells); vessels, inflammation and large grafts break this privilege, letting host T cells attack donor epithelium, stroma or endothelium; endothelial loss causes oedema and graft failure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Non-steroid options (ciclosporin, tacrolimus, anti-VEGF) have mixed or emerging evidence; steroids remain first-line.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Symptoms: redness, photophobia, blurred vision, ache.</li><li>Endothelial rejection: keratic precipitates on graft (Khodadoust line), graft oedema, anterior chamber cells.</li><li>Stromal: subepithelial infiltrates, vessels into graft; epithelial: rejection line.</li><li>Other: loose/broken suture with mucus or infiltrate, raised pressure, wound leak after trauma.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Graft infection (bacterial/fungal/herpes)", "Infiltrate, ulcer, often near suture"],["Late endothelial failure", "Gradual oedema, no inflammation"],["Steroid-induced glaucoma", "High pressure, quiet eye"],["Uveitis", "Cells without graft-specific KPs"],["Herpes simplex recurrence", "Dendrite, history of HSV keratitis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp: KPs, oedema, vessels, sutures, fluorescein staining; pressure.</li><li>Corneal scraping for culture if infiltrate.</li><li>Pachymetry (thickness), specular microscopy (endothelial count) in follow-up.</li></ul>
` },

{ id: "staging", title: "Graft tool", html: `
<p>Enter details and symptoms: the tool sets urgency and steroid plan.</p>
<div class="calc" data-calc="ktxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Suspected rejection: same-day ophthalmology; intensive steroid drops (e.g. ${dr("prednisolone")} acetate 1% hourly) then slow taper; add oral or IV steroid for severe endothelial rejection.${r(1,2)}</li><li>Loose or broken suture: remove promptly (infection risk) with antibiotic cover.</li><li>Infection: scrape, intensive antibiotic drops, reduce steroid carefully under specialist.</li><li>Raised pressure: ${dr("timolol")}, ${dr("acetazolamide")}; review steroid.</li><li>Failed graft: regraft (often endothelial keratoplasty).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term low-dose steroid drops are common after penetrating grafts; herpes history — prophylactic ${dr("aciclovir")}; monitor pressure and cataract on steroids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: higher rejection, amblyopia — very close follow-up.</li><li>Eyes with vessels, previous rejection, large grafts: high risk — systemic immunosuppression sometimes used.</li><li>Pregnancy and travel: keep drops going.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient stopped drops, now red and blurry", "Rejection likely — restart intensive steroid, same-day review"],["Red eye with infiltrate at a suture", "Infection — culture, antibiotics before steroid increase"],["Blunt trauma to grafted eye", "Wound dehiscence risk — urgent assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rejection, graft failure, infection, glaucoma, cataract, high astigmatism, wound rupture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent visits in the first year; sutures removed in stages over 1–2 years; lifelong RSVP awareness.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Graft patient with red or blurred eye", [F.s("Slit lamp: KPs, oedema, infiltrate, sutures"), F.a, F.d("Infiltrate/ulcer?"), F.b([["Yes", F.e("Treat infection (culture)")], ["No", F.e("Rejection: intensive steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as conjunctivitis", "Graft loss", "RSVP = same-day eye review"],["Sudden stop of steroid drops", "Rejection", "Slow tapers"],["Leaving loose sutures", "Infection, rejection", "Remove promptly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Warning mnemonic?", "RSVP: redness, sensitivity to light, visual loss, pain.")}
${qa("Intern/MO", "Commonest type of rejection?", "Endothelial rejection.")}
${qa("Specialist", "Treatment of severe endothelial rejection?", "Hourly topical steroid plus systemic steroid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Corneal allograft rejection and failure (via search summary). <a href="https://eyewiki.aao.org/Corneal_Allograft_Rejection_and_Failure" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">Prophylaxis and treatment of corneal graft rejection, Eye (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7042259" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rejection signs, steroid regimen, failure rule", "<span class='warn'>Search summary</span>", "EyeWiki/reviews"],["Graft types, RSVP, risks", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ktxcalc"]], "qc")}
` }
]
});
