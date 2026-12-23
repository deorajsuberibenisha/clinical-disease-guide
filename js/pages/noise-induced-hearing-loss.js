/* Noise-induced hearing loss — NEW (batch N-223, 22 Dec 2026). Related: hearing-loss, tinnitus, sudden-sensorineural-hearing-loss, vestibular-schwannoma, occupational-health, ototoxicity, driving-medical-fitness, older-people-health, adolescent-health, trauma-adult. Sources (search summaries): Society of Occupational Medicine guidance on interpreting audiograms for NIHL (Oct 2024 and supplementary Sept 2024); CDC NIOSH criteria documents (stacks 6376, 190544, 211443, 214972, 215200); PMC4415960 (4 kHz notch); PMC5484347; Mkwanazi et al. Noise Health 2025 (University of Pretoria): NIOSH REL 85 dBA 8-h TWA, 3-dB exchange; 40-year career at 85 dBA ~8% excess risk; notch 4 kHz ≥ 10 dB worse than 2 and 8 kHz (definitions vary); NIHL begins at high frequencies, bilaterally symmetric; HSE rapid loss ≥ 30 dB sum 3/4/6 kHz; OSHA STS ≥ 10 dB average 2/3/4 kHz; hearing conservation programme above 85 dBA. WHO safe listening, TTS, management, differentials recalled, marked. Calculator: nihlcalc. */
registerPage({
id: "noise-induced-hearing-loss",
title: "Noise-induced hearing loss",
subtitle: "Noise-induced hearing loss (NIHL) is permanent sensorineural loss from cochlear outer hair cell damage after prolonged exposure to loud sound (occupational or recreational: machinery, construction, mining, music, earphones, firearms). Acoustic trauma (blast, gunshot) can cause sudden loss. WHO estimates over 1 billion young people are at risk from unsafe listening. Features: gradual bilateral, roughly symmetric high-frequency loss; difficulty hearing speech in noise; tinnitus. Temporary threshold shift after exposure becomes permanent with repetition. Audiogram: a notch at 3–6 kHz (classically 4 kHz) with recovery at 8 kHz, at least 10 dB worse than at 2 and 8 kHz. Age-related loss is superimposed later. Exposure limits: NIOSH recommends 85 dBA as an 8-hour time-weighted average with a 3-dB exchange rate (88 dBA for 4 h, 91 dBA for 2 h). A hearing conservation programme is required above 85 dBA: noise assessment, engineering controls, administrative controls, hearing protection (earplugs or earmuffs), audiometric surveillance (baseline and annual) and training. Surveillance criteria: OSHA standard threshold shift, a ≥ 10 dB average shift at 2, 3 and 4 kHz; UK HSE rapid loss, ≥ 30 dB summed shift at 3, 4 and 6 kHz. Management: there is no cure. Prevent further exposure; give hearing aids; tinnitus management; communication strategies. Exclude other causes, especially if asymmetric (vestibular schwannoma: MRI) or sudden (sudden SNHL is an emergency: steroids). Safe listening: keep personal device volume below 60% and limit time, use noise-cancelling headphones, and take breaks.",
age: "Adolescents and adults", specs: ["ent","ph"],
keywords: ["noise-induced hearing loss","NIHL","4 kHz notch","occupational hearing loss","85 dBA","hearing conservation programme","hearing protection","acoustic trauma","safe listening","tinnitus noise","audiometric surveillance","temporary threshold shift"],
related: ["hearing-loss","tinnitus","sudden-sensorineural-hearing-loss","vestibular-schwannoma","occupational-health","ototoxicity","driving-medical-fitness","older-people-health","adolescent-health","trauma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Limit exposure to 85 dBA over 8 hours (3-dB exchange); look for a 4 kHz audiogram notch; hearing conservation programmes with protection and annual audiometry prevent this permanent loss.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Limit</h4><p>85 dBA/8 h.</p></div>
<div><h4>Exchange</h4><p>+3 dB = ½ time.</p></div>
<div><h4>Audiogram</h4><p>4 kHz notch.</p></div>
<div><h4>Protect</h4><p>Plugs, muffs.</p></div>
<div><h4>Survey</h4><p>Annual audiometry.</p></div>
<div><h4>Asymmetric?</h4><p>MRI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hydropower construction, mining, sawmills and military firing ranges expose Bhutanese workers to hazardous noise; young people using earphones at high volume are another growing group ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>NIHL is entirely preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Metabolic and mechanical outer hair cell damage, synaptopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Notch definitions; surveillance criteria.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Difficulty in noise, tinnitus, muffled hearing after exposure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Presbycusis, ototoxicity, Ménière's, vestibular schwannoma, sudden SNHL.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy, pure-tone audiometry.</li><li>MRI if asymmetric.</li></ul>
` },

{ id: "staging", title: "Noise tool", html: `
<p>Enter noise level and duration: the tool calculates dose.</p>
<div class="calc" data-calc="nihlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop/reduce exposure.${r(2)}</li><li>Hearing aids, tinnitus care.</li><li>Workplace programme.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug reverses NIHL; ${dr("prednisolone")} only for sudden SNHL/acoustic trauma per ENT.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/teens: safe listening education.</li><li>Musicians: custom filtered earplugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden loss after blast", "Urgent ENT, consider steroids"],["Unilateral loss in a driller", "MRI to exclude schwannoma"],["STS on annual audiogram", "Re-fit protection, investigate exposure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Communication difficulty, isolation, tinnitus, accidents.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual audiometry for exposed workers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Noise-exposed worker", [F.s("Baseline audiogram"), F.a, F.d("Notch or shift?"), F.b([["Yes", F.e("Reduce exposure, refer")], ["No", F.e("Annual surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring asymmetry", "Missed tumour", "MRI"],["Poorly fitted plugs", "No protection", "Fit testing"],["No baseline audiogram", "Can't track", "Pre-employment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical audiogram?", "Notch at 4 kHz.")}
${qa("Intern/MO", "NIOSH limit?", "85 dBA 8-h TWA.")}
${qa("Specialist", "Exchange rate meaning?", "Every 3 dB rise halves safe time.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Society of Occupational Medicine. Interpreting audiograms for NIHL (2024) (via search summary). <a href="https://www.som.org.uk/sites/som.org.uk/files/Interpreting_an_Audiogram_for_Indications_of_NIHL_Oct_24.pdf" target="_blank" rel="noopener">SOM</a></li>
<li id="ref-2">CDC NIOSH. Criteria for a recommended standard: occupational noise exposure (via search summary). <a href="https://stacks.cdc.gov/view/cdc/6376/cdc_6376_DS1.pdf" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">Hearing conservation programme outcomes (Noise Health 2025) (via search summary). <a href="https://repository.up.ac.za/bitstreams/f70c8591-6d75-4209-a7f7-fbd12fe213de/download" target="_blank" rel="noopener">UP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["85 dBA, exchange, notch, surveillance criteria", "<span class='warn'>Search summary</span>", "NIOSH/SOM"],["WHO safe listening, management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nihlcalc"]], "qc")}
` }
]
});
