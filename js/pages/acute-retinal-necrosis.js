/* Acute retinal necrosis (ARN) — NEW (batch N-416, 22 Dec 2026). Related: herpes-zoster-ophthalmicus, cmv-retinitis, ocular-toxoplasmosis, uveitis, retinal-detachment, endophthalmitis, redeye-adult, sudden-vision-loss, hiv-adult, viral-encephalitis. Sources (search summaries): Eye 2024 review (s41433-024-03028-x — causes, PCR yield, no guidelines, IV aciclovir standard 40 years, RD risk factors, VZV 2.5-fold); PMC2095441, PMC4567584 (PPV 99%, NPV 68%); PMC7367936 (UK series — oral therapy, foscarnet, ganciclovir, cidofovir); PMC11556361 (SUN criteria, empirical treatment); Front Ophthalmol 2022 mini review; Surv Ophthalmol 2023 systematic review. Bimodal virology, symptoms, AAO criteria, fellow-eye risk, dosing/durations, intravitreal use, steroid timing, aspirin, laser, vitrectomy, RD rate, HIV/PORN/CMV, encephalitis association recalled, marked. Calculator: arncalc. */
registerPage({
id: "acute-retinal-necrosis",
title: "Acute retinal necrosis (ARN)",
subtitle: "Reviews (via search summary): VZV most frequent cause, then HSV-1 and HSV-2; largely clinical diagnosis; PCR of ocular fluid positive in > 80%; no conclusive data that vitreous beats aqueous; ocular fluid viral DNA PPV 99%, NPV 68%; SUN criteria — peripheral retinal necrosis with positive PCR or characteristic appearance; negative PCR does not exclude; start empirical systemic antivirals while awaiting results; IV aciclovir standard for 40 years; oral aciclovir/valaciclovir used in some; intravitreal foscarnet adjunct; IV ganciclovir/cidofovir in selected; no established guidelines; retinal detachment risk — low initial acuity, greater clock-hour extent of necrosis, VZV (2.5-fold higher RD rate). Recalled: immunocompetent or immunocompromised adults (bimodal: HSV younger, VZV older); unilateral painful red eye with blurred vision, floaters, photophobia; triad (AAO criteria) — peripheral retinal necrosis with discrete borders, rapid circumferential progression without treatment, occlusive vasculopathy (arteritis), prominent vitreous/anterior chamber inflammation; second eye involved in ~1/3 without treatment (can be years later); IV aciclovir 10 mg/kg 8-hourly 7–14 days then oral valaciclovir 1–2 g three times daily for ≥ 6 weeks–3 months; intravitreal ganciclovir/foscarnet to hasten control; steroids only after antiviral cover; aspirin for vasculopathy (variable); laser demarcation (prophylactic) controversial; vitrectomy with silicone oil for detachment (RD in 50–75%); HIV test; in advanced HIV consider PORN (progressive outer retinal necrosis) and CMV retinitis; HSV encephalitis history association.",
age: "Adults (any age); immunocompetent and immunocompromised", specs: ["eye","id","emerg"],
keywords: ["acute retinal necrosis","arn","herpetic retinitis","vzv retinitis","hsv retinitis","necrotising retinitis","peripheral retinal whitening","occlusive retinal vasculitis","porn progressive outer retinal necrosis"],
related: ["herpes-zoster-ophthalmicus","cmv-retinitis","ocular-toxoplasmosis","uveitis","retinal-detachment","endophthalmitis","redeye-adult","sudden-vision-loss","hiv-adult","viral-encephalitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painful red eye with blurred vision and floaters, with patches of white necrotic retina in the periphery spreading quickly, blocked vessels and dense vitreous inflammation, is acute retinal necrosis — a herpes (VZV/HSV) infection that can blind both eyes; start IV aciclovir (or high-dose oral valaciclovir) immediately, send aqueous for PCR, add intravitreal antivirals in severe cases, give steroids only after antivirals, test for HIV, and watch for retinal detachment and the other eye.${r(1,2)}</p>
<div class="glance">
<div><h4>Virus</h4><p>VZV, HSV.</p></div>
<div><h4>Retina</h4><p>Peripheral necrosis.</p></div>
<div><h4>Test</h4><p>Aqueous PCR.</p></div>
<div><h4>Treat</h4><p>IV aciclovir.</p></div>
<div><h4>Then</h4><p>Valaciclovir ≥ 6 wk.</p></div>
<div><h4>Risk</h4><p>Detachment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, suspected ARN is an ophthalmic emergency — start IV ${dr("aciclovir")} at once at JDWNRH or the nearest hospital, test for HIV, and arrange PCR and vitreoretinal care (detachment surgery may need referral) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; poor visual outcomes in over half (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Herpes virus replication in the retina causes full-thickness necrosis and occlusive arteritis; necrotic thin retina tears, causing rhegmatogenous detachment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IV vs oral induction, intravitreal adjuncts, prophylactic laser.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain, redness, photophobia, floaters, blurred vision.</li><li>Anterior uveitis (granulomatous), raised pressure.</li><li>Peripheral yellow-white necrosis with sharp borders, arteritis, vitritis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["CMV retinitis", "Advanced HIV, slow, minimal vitritis"],["PORN", "Advanced HIV, outer retina, no vitritis"],["Toxoplasma retinochoroiditis", "Focal lesion next to scar"],["Syphilitic retinitis", "Serology"],["Endophthalmitis", "Surgery/trauma, hypopyon"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Aqueous/vitreous PCR (VZV, HSV, CMV, Toxoplasma).</li><li>HIV test, syphilis serology; renal function.</li><li>Widefield photos; B-scan if media hazy; MRI if neurological symptoms.</li></ul>
` },

{ id: "staging", title: "ARN tool", html: `
<p>Enter weight, creatinine clearance and extent: the tool suggests antiviral dosing.</p>
<div class="calc" data-calc="arncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV ${dr("aciclovir")} 10 mg/kg 8-hourly 7–14 days (renally adjusted), or oral valaciclovir 2 g three times daily.${r(1,2)}</li><li>Intravitreal ganciclovir/foscarnet for severe/near-macula disease.</li><li>Oral valaciclovir maintenance ≥ 6 weeks–3 months.</li><li>Steroids (${dr("prednisolone")}) after 24–48 h of antivirals; vitrectomy for detachment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Aciclovir nephrotoxicity — hydrate, adjust for renal function.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV/immunosuppressed: more aggressive, consider PORN/CMV.</li><li>Children: HSV-2 (neonatal history).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PCR negative, typical picture", "Continue antivirals"],["Lesion approaching macula", "Intravitreal antiviral"],["Retinal detachment", "Vitrectomy with silicone oil"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Retinal detachment, optic neuropathy, fellow-eye involvement, blindness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent (every few days) initially; long-term for RD and fellow eye.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful red eye + peripheral retinal whitening", [F.s("Aqueous PCR, HIV test"), F.a, F.d("ARN suspected?"), F.b([["Yes", F.e("IV aciclovir now ± intravitreal")], ["No", F.e("Other uveitis workup")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for PCR", "Rapid spread", "Treat empirically"],["Steroids alone", "Fulminant necrosis", "Antivirals first"],["Short oral course", "Fellow eye", "≥ 6 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest virus?", "VZV.")}
${qa("Intern/MO", "Initial treatment?", "IV aciclovir.")}
${qa("Specialist", "Major late complication?", "Retinal detachment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Acute retinal necrosis review (Eye 2024, via search summary). <a href="https://www.nature.com/articles/s41433-024-03028-x" target="_blank" rel="noopener">Nature</a></li>
<li id="ref-2">Acute retinal necrosis diagnosis and management (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4567584" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Virology, PCR yield, IV aciclovir, RD risk", "<span class='warn'>Search summary</span>", "Reviews"],["Dosing, durations, steroid timing, PORN", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "arncalc"]], "qc")}
` }
]
});
