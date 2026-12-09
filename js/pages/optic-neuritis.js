/* Optic neuritis. NEW disease (batch N-83, 9 Dec 2026). Related: ms-adult, nmosd, sudden-vision-loss.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: methylprednisolone succinate 500 mg injection, prednisolone 5 mg.
   Merck Manual Professional, Optic neuritis (Apr 2026: most from demyelinating disease, especially MS; also NMO, MOGAD, infections
   (viral, sinusitis, meningitis, TB, syphilis, HIV), SLE; TNF inhibitors and checkpoint inhibitors can cause it; commonest optic
   neuropathy under 50; subacute loss, maximal within several days, scotoma to blindness; most have eye pain worse with eye
   movement; colour vision disturbed out of proportion to acuity; RAPD usual if other eye spared; ~two-thirds retrobulbar with
   normal disc, rest disc hyperaemia/oedema; gadolinium MRI brain and orbits — optic nerve enhancement, periventricular lesions;
   test NMO and MOG antibodies unless classic MS; high-dose IV methylprednisolone or high-dose oral prednisone may speed recovery
   but final vision no different; low-dose oral prednisone alone does not help and may increase recurrence; plasma exchange for NMO
   or severe non-recovering cases; most typical episodes recover significantly in 2–3 months; NMO/MOGAD recur more, NMO recovers
   worse; NMO/MOGAD must not get certain MS drugs). AAO EyeWiki, Demyelinating optic neuritis (Nov 2026: ONTT 457 patients; arms
   placebo, IV methylprednisolone 250 mg 6-hourly × 3 days then prednisone 1 mg/kg × 11 days, oral prednisone 1 mg/kg × 14 days;
   current — methylprednisolone 1000 mg IV daily × 3 days then 11-day oral taper; low-dose oral steroid contraindicated (recurrence
   up to 28%); 94% 20/40 or better at 5 years, 3% 20/200 or worse; MS at 15 years 25% with no MRI lesions vs 72% with ≥ 1 lesion,
   50% overall). */
registerPage({
id: "optic-neuritis",
title: "Optic Neuritis",
subtitle: "Inflammation of the optic nerve, usually in young adults: vision in one eye blurs over a few days, colours look washed out, and the eye aches when it moves. Most people recover good vision within 2–3 months. It is often the first sign of multiple sclerosis, and sometimes of NMOSD or MOG antibody disease — so every patient needs an MRI and a neurology plan.",
age: "Mostly under 50 years", specs: ["eye", "neuro"],
keywords: ["optic neuritis", "retrobulbar neuritis", "papillitis", "demyelinating optic neuritis", "painful vision loss", "pain on eye movement", "colour desaturation", "RAPD", "relative afferent pupillary defect", "ONTT", "MOG antibody", "MOGAD", "multiple sclerosis eye", "methylprednisolone optic neuritis"],
related: ["ms-adult", "nmosd", "sudden-vision-loss", "autoimmune-encephalitis", "uveitis"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Young adult + vision falling over days in one eye + pain on moving the eye + washed-out colours + an RAPD = optic neuritis (Merck).${r(1)} In two-thirds the disc looks normal — the patient sees nothing and the doctor sees nothing.</p>
<div class="glance">
<div><h4>Cause</h4><p>Mostly MS; also NMOSD, MOGAD, infection, SLE (Merck).</p></div>
<div><h4>Signs</h4><p>RAPD, colour loss, central scotoma (Merck).</p></div>
<div><h4>Test</h4><p>Gadolinium MRI brain + orbits; AQP4/MOG antibodies (Merck).</p></div>
<div><h4>Treat</h4><p>Methylprednisolone 1 g IV × 3 days then taper (EyeWiki).</p></div>
<div><h4>Never</h4><p>Low-dose oral prednisone alone (Merck; EyeWiki).</p></div>
<div><h4>Outlook</h4><p>94% see 20/40 or better at 5 years (EyeWiki).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Methylprednisolone 500 mg injection (2 vials = 1 g) and prednisolone 5 mg are on the NEML. MRI is available at JDWNRH; antibody tests (AQP4, MOG) are sent abroad. Test for AQP4 and MOG antibodies unless the picture is classic MS (Merck) — see the NMOSD page.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Cause", "Note (Merck)"], [
["Multiple sclerosis", "Commonest"],
["NMOSD (AQP4)", "Severe, recurrent, worse recovery"],
["MOGAD", "Recurrent; extensive nerve enhancement"],
["Infection", "Viral, sinusitis, meningitis, TB, syphilis, HIV"],
["Drugs", "TNF-alpha and checkpoint inhibitors"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Optic neuritis", [F.s("Immune attack on optic nerve myelin"), F.a, F.e("Conduction block — vision, colour loss"), F.a, F.e("Swollen nerve — pain on eye movement"), F.a, F.ok("Remyelination → recovery in 2–3 months (typical)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki (ONTT)", "This guide"], [
["Steroid dose", "High-dose IV or high-dose oral", "1 g IV × 3 days + 11-day taper", "1 g IV × 3 days"],
["Benefit", "Speeds recovery; same final vision", "Same", "Offer, especially if severe"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Vision", "Falls over several days; central scotoma to blindness"],
["Pain", "Most; worse with eye movement"],
["Colour", "Washed out, out of proportion to acuity"],
["Pupil", "RAPD if other eye spared"],
["Disc", "Normal in ~2/3 (retrobulbar); swollen in ~1/3"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Ischaemic optic neuropathy", "Older, painless, vascular risks"],
["Compressive lesion", "Slowly progressive — MRI"],
["Toxic/nutritional", "Both eyes, painless (Merck — optic neuropathy, not neuritis)"],
["Retinal causes", "Abnormal retina"],
["Giant cell arteritis", "Over 50, headache, jaw pain"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["Acuity, colour plates, fields", "Baseline; colour tests false-positive in colour-blind men"],
["Swinging-light test", "RAPD"],
["MRI brain + orbits with gadolinium", "Nerve enhancement; MS lesions"],
["AQP4 and MOG antibodies", "Unless classic MS"],
["Infection screen as indicated", "Syphilis, HIV, TB"]])}
` },

{ id: "staging", title: "Typical or atypical? helper", html: `
<p>Tick the features; the tool flags atypical optic neuritis (NMOSD/MOGAD/other causes), gives the steroid plan and the MS risk by MRI (EyeWiki ONTT).</p>
<div class="calc" data-calc="onplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>High-dose steroid</b>: methylprednisolone 1000 mg IV daily for 3 days, then an 11-day oral prednisone taper (EyeWiki) — speeds recovery, final vision unchanged (Merck).${r(2)}</li>
<li><b>Do not</b> give low-dose oral prednisone alone — no benefit, more recurrences (Merck; EyeWiki).</li>
<li><b>Plasma exchange</b> for NMOSD attacks or severe cases not recovering after steroids (Merck).</li>
<li>Neurology referral: MS risk counselling; NMOSD/MOGAD need different long-term drugs — some MS drugs harm them (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Methylprednisolone", "1000 mg IV daily × 3 days (EyeWiki)", "NEML 500 mg vial"],
["Prednisone/prednisolone taper", "11 days after IV (EyeWiki); ONTT used 1 mg/kg", "NEML prednisolone 5 mg"],
["Low-dose oral prednisone alone", "Avoid", "Recurrence up to 28% (EyeWiki)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["NMOSD / MOGAD", "More recurrences; NMOSD recovers worse (Merck)"],
["On TNF or checkpoint inhibitors", "Drug-induced (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["26-year-old woman: right eye blur 4 days, pain on looking sideways, RAPD, normal disc", "Typical — MRI, offer IV methylprednisolone"],
["Both eyes, vision counting fingers, no recovery at 3 weeks", "Atypical — AQP4/MOG, plasma exchange (Merck)"],
["MRI shows 3 periventricular lesions", "MS risk ~72% at 15 years (EyeWiki) — neurology"],
["Clinic gives prednisolone 20 mg daily", "Stop — low-dose oral alone harms"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Persistent visual loss", "3% 20/200 or worse at 5 years (EyeWiki)"],
["Recurrence", "Higher with NMOSD/MOGAD (Merck)"],
["Multiple sclerosis", "50% at 15 years overall (EyeWiki)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review vision at 2–4 weeks and 3 months; recovery expected by 2–3 months (Merck). Poor recovery → re-think the cause.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Fundus in bilateral optic neuritis", src: "images/optic-neuritis-fundus.png", mod: "Colour fundus photographs", ctx: "34-year-old woman, febrile illness, both eyes affected days apart, right RAPD", loc: "Right (left image) and left (right image) fundi", find: "Optic discs and retina without dramatic changes despite poor vision (right 2/60, left 6/24)", interp: "The disc often looks normal in optic neuritis (retrobulbar in ~2/3 — Merck); diagnosis rests on history, RAPD and MRI", by: "ICON2022", page: "https://commons.wikimedia.org/wiki/File:Optic_Neuritis.png", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Subacute painful vision loss", [F.e("Acuity, colour, RAPD, fundus"), F.a, F.e("MRI brain + orbits"), F.a, F.d("Atypical (bilateral, severe, no recovery, no pain)?"), F.a, F.b([["Yes", F.e("AQP4/MOG; steroids ± plasma exchange")], ["No", F.ok("IV methylprednisolone or observe; neurology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Low-dose oral prednisone", "More recurrences", "High-dose IV or none"],
["No MRI", "MS risk unknown", "MRI for all"],
["Treating NMOSD as MS", "Some MS drugs worsen it (Merck)", "Antibody test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pupil sign?", "Relative afferent pupillary defect (Merck).")}
${qa("Intern/MO", "Effect of IV steroids?", "Faster recovery, same final vision (Merck).")}
${qa("Specialist", "15-year MS risk with normal baseline MRI?", "25% (EyeWiki, ONTT).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Optic neuritis. Apr 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/optic-nerve-disorders/optic-neuritis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American Academy of Ophthalmology EyeWiki. Demyelinating optic neuritis. Nov 2026. <a href="https://eyewiki.org/Demyelinating_Optic_Neuritis" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML drugs"],
["Merck", "<span class='pass'>Read directly</span>", "Apr 2026"],
["EyeWiki", "<span class='pass'>Read directly</span>", "Nov 2026"],
["Steroid dose", "<span class='unv'>1 source</span>", "EyeWiki (Merck gives no mg)"],
["Calculator", "<span class='pass'>Tested</span>", "onplan"]], "qc")}` }
]
});
