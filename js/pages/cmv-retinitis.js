/* CMV retinitis — NEW (batch N-389, 22 Dec 2026). Related: hiv-adult, hiv-child, cytomegalovirus, uveitis, retinal-detachment, toxoplasmosis, visual-field-defects, hiv-tb-coinfection, diabetic-retinopathy, retinal-vein-occlusion. Sources (search summaries): clinicalinfo.hiv.gov Cytomegalovirus disease (stopping at CD4 ≥ 100); EyeWiki CMV retinitis (21-day induction); AAO EyeNet How to treat CMV retinitis (2–3 weeks induction); PMC2861935, PMC7205172 reviews (valganciclovir 900 mg BD then daily, monitoring, CD4 < 50). Symptoms, fundus appearance, zones, intravitreal therapy, ART timing, IRU, screening recalled, marked. Calculator: cmvrcalc. */
registerPage({
id: "cmv-retinitis",
title: "CMV retinitis",
subtitle: "Reviews, EyeWiki, AAO EyeNet and US HIV OI guideline excerpt (via search summary): commonest opportunistic eye infection in HIV, usually CD4 under 50; induction oral valganciclovir 900 mg twice daily for 14–21 days (or IV ganciclovir), then 900 mg once daily maintenance; blood counts twice weekly in induction and weekly in maintenance (marrow suppression, renal dysfunction); stop maintenance when lesions inactive, on ART with CD4 above 100 for 3–6 months and at least 3 months treatment. Recalled: floaters, flashes, blurred vision, field loss, painless, often unilateral first; fundus — \"pizza pie\"/\"cottage cheese and ketchup\" haemorrhagic necrotising retinitis along vessels, or granular peripheral form, little vitreous inflammation; zone 1 (near macula/optic disc) sight-threatening — intravitreal ganciclovir/foscarnet injections plus systemic; start ART within 2 weeks; immune recovery uveitis; retinal detachment; screening of CD4 under 50 by dilated fundoscopy every 3 months in some programmes; WHO advocates screening where available; other CMV disease (colitis, oesophagitis, encephalitis).",
age: "Adults and children with advanced HIV (CD4 under 50); also transplant and other severe immunosuppression", specs: ["eye","id","medicine"],
keywords: ["cmv retinitis","cytomegalovirus retinitis","hiv eye infection","pizza pie retina","floaters hiv","aids retinitis","valganciclovir eye","ganciclovir intravitreal","immune recovery uveitis"],
related: ["hiv-adult","hiv-child","cytomegalovirus","uveitis","retinal-detachment","toxoplasmosis","visual-field-defects","hiv-tb-coinfection","diabetic-retinopathy","retinal-vein-occlusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">New floaters, flashes or a patch of lost vision in a person with advanced HIV (CD4 under 50) suggest CMV retinitis — a painless, sight-destroying necrotising infection of the retina; dilate and examine the fundus (white necrosis with haemorrhages along vessels), refer urgently to an eye specialist, start oral valganciclovir 900 mg twice daily for 2–3 weeks then once daily, add intravitreal injections for lesions near the macula or optic disc, and start ART within 2 weeks.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>HIV, CD4 &lt; 50.</p></div>
<div><h4>Symptoms</h4><p>Floaters, field loss.</p></div>
<div><h4>Fundus</h4><p>Necrosis + bleeds.</p></div>
<div><h4>Induction</h4><p>Valganciclovir BD.</p></div>
<div><h4>ART</h4><p>Within 2 weeks.</p></div>
<div><h4>Monitor</h4><p>Blood count.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, people with advanced HIV are managed through the national HIV programme; ask every patient with low CD4 about floaters or visual loss, arrange dilated fundoscopy by the ophthalmologist at JDWNRH or regional referral hospitals, and coordinate valganciclovir/ganciclovir supply and ART with the HIV clinic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Before effective ART, up to a third of people with AIDS developed CMV retinitis; now much less common but still seen with late diagnosis or treatment failure (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reactivation of latent cytomegalovirus with profound loss of CD4 cells; haematogenous spread to retina causes full-thickness necrosis spreading slowly along vessels; healed retina is thin and prone to detachment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Induction length: 14–21 days in some sources, 21 days or until lesions stabilise in others.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Floaters, flashes, blurred vision, scotoma or field loss; painless, white eye.</li><li>Often one eye first; may be asymptomatic if peripheral.</li><li>Fundus: fulminant (haemorrhagic, "pizza pie") or indolent granular peripheral lesions; minimal vitreous cells.</li><li>Zone 1: within 1,500 µm of fovea or 3,000 µm of optic disc — immediately sight-threatening.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["HIV microvasculopathy", "Cotton-wool spots, no progression"],["Toxoplasma retinochoroiditis", "Dense vitritis, 'headlight in fog'"],["Acute retinal necrosis / PORN (VZV, HSV)", "Rapid, peripheral, multifocal; PORN no vitritis"],["Syphilitic retinitis", "Placoid lesions; serology"],["Candida endophthalmitis", "Fluffy white vitreous balls"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dilated fundoscopy (indirect) by ophthalmologist; fundus photographs to track borders.</li><li>CD4 count, HIV viral load; blood count, creatinine before treatment.</li><li>Aqueous/vitreous PCR for CMV if atypical.</li><li>Look for other CMV disease (colitis, oesophagitis, encephalitis) and other opportunistic infections; syphilis serology.</li></ul>
` },

{ id: "staging", title: "CMV retinitis tool", html: `
<p>Enter CD4 and findings: the tool suggests treatment phase and checks.</p>
<div class="calc" data-calc="cmvrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Induction: oral valganciclovir 900 mg twice daily (with food) for 14–21 days, or IV ganciclovir 5 mg/kg twice daily; adjust for kidney function.${r(1,2)}</li><li>Zone 1 lesions: add intravitreal ganciclovir or foscarnet injections.</li><li>Maintenance: valganciclovir 900 mg once daily.</li><li>Start ART within 2 weeks of anti-CMV therapy; ${dr("cotrimoxazole")} prophylaxis as per programme.</li><li>Stop maintenance when lesions are inactive, at least 3 months of therapy, and CD4 above 100 for 3–6 months on ART.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Valganciclovir/ganciclovir: neutropenia, anaemia, thrombocytopenia, kidney injury — blood count twice weekly in induction, weekly in maintenance; foscarnet (nephrotoxic, electrolyte disturbance) if ganciclovir resistance or severe neutropenia; teratogenic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with HIV: same principles, weight-based dosing; often presents late with reduced vision or squint.</li><li>Transplant recipients: reduce immunosuppression where possible.</li><li>Pregnancy: ganciclovir is teratogenic — specialist decision.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Valganciclovir unavailable", "IV ganciclovir induction or intravitreal injections; escalate supply"],["Vision worsens after starting ART", "Immune recovery uveitis vs progression — ophthalmology"],["Neutrophils under 0.5", "Hold/reduce, G-CSF, or switch to foscarnet"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent blindness, rhegmatogenous retinal detachment (in up to a third of healed eyes), immune recovery uveitis with macular oedema, cataract, drug toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Fundoscopy every 2 weeks in induction, then monthly; blood counts as above; CD4 and viral load per HIV programme.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HIV with visual symptoms", [F.s("CD4, dilated fundoscopy"), F.a, F.d("Necrotising retinitis?"), F.b([["Yes", F.e("Valganciclovir induction ± intravitreal; ART within 2 weeks")], ["No", F.e("Look for other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring floaters in low CD4", "Blindness", "Dilated fundoscopy"],["Delaying ART for months", "Progression and other OIs", "Start within 2 weeks"],["No blood count monitoring", "Severe neutropenia", "Twice weekly in induction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical CD4 count in CMV retinitis?", "Under 50 cells/µL.")}
${qa("Intern/MO", "Induction regimen?", "Valganciclovir 900 mg twice daily for 14–21 days.")}
${qa("Specialist", "When can maintenance stop?", "Inactive lesions, ≥ 3 months therapy, CD4 > 100 for 3–6 months on ART.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">clinicalinfo.hiv.gov. Cytomegalovirus disease — adult and adolescent OI guidelines (via search summary). <a href="https://clinicalinfo.hiv.gov/en/node/9174" target="_blank" rel="noopener">HIV.gov</a></li>
<li id="ref-2">EyeWiki. CMV retinitis (via search summary). <a href="https://eyewiki.aao.org/CMV_Retinitis" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Doses, monitoring, stopping rule", "<span class='warn'>Search summary</span>", "Reviews/HIV.gov"],["Fundus features, zones, IRU", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cmvrcalc"]], "qc")}
` }
]
});
