/* HTLV-1 infection and its diseases, all ages. Batch 468, 1 Jan 2027. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "htlv-1-infection",
title: "HTLV-1 Infection",
subtitle: "A lifelong, mostly silent virus that can cause stiff legs, T-cell cancer, eye disease and severe worms",
age: "All ages", specs: ["id", "medicine", "neuro", "onc", "obg", "paeds", "derm", "eye"],
keywords: ["HTLV-1", "HTLV-I", "human T-cell lymphotropic virus", "human T-cell leukaemia virus", "HAM/TSP", "HTLV-1 associated myelopathy", "tropical spastic paraparesis", "adult T-cell leukaemia lymphoma", "ATL", "ATLL", "flower cells", "infective dermatitis", "HTLV uveitis", "strongyloides hyperinfection", "proviral load", "breastfeeding HTLV", "blood donor HTLV", "mogamulizumab"],
related: ["strongyloidiasis","hereditary-spastic-paraplegia","lathyrism","cord-compression-adult","transverse-myelitis","peripheral-t-cell-lymphoma","leukaemia-lymphoma","hypercalcaemia","uveitis","hiv-adult","breastfeeding","spasticity-management","neurogenic-bladder","eczema"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">HTLV-1 is a virus that stays in T cells for life. It is a relative of HIV but does not cause AIDS, and most carriers stay well. About 5–10 in 100 develop a serious disease, often after decades.${r(1)} There is no cure and no vaccine, so stopping spread and catching disease early are the main tools.</p>
<div class="glance">
<div><h4>Spread</h4><p>Breast milk, sex, blood with cells, shared needles, organ transplant. Not by touch, food or insects.</p></div>
<div><h4>Test for it in</h4><ul><li>Slowly stiffening legs with bladder trouble</li><li>T-cell leukaemia or lymphoma, or high calcium with lymphocytes</li><li>Severe or returning ${P("strongyloidiasis", "strongyloides")}</li><li>Unexplained uveitis; stubborn infected eczema in a child</li><li>Family or partner of a known case</li></ul></div>
<div><h4>Confirm</h4><p>A reactive screening test is not a diagnosis. Confirm by western blot or line immunoassay, or PCR for viral DNA.${r(1)}</p></div>
<div><h4>Healthy carrier</h4><p>No drug treatment. Explain, check for strongyloides, and review once or twice a year where possible.</p></div>
<div><h4>Mothers</h4><p>Avoid breastfeeding if safe formula is truly possible. If not, breastfeed for less than 3 months.</p></div>
<div><h4>Never</h4><p>Donate blood. Start steroids without thinking of strongyloides.</p></div>
</div>
${box("red", "Act the same day", `<ul><li>Known carrier with fever, cough, belly pain, shock or meningitis: possible strongyloides spread through the body. Treat now.</li><li>Carrier with thirst, confusion and lumps or very high white cells: check calcium; likely adult T-cell leukaemia or lymphoma.</li><li>Legs getting weak over days: MRI for ${P("cord-compression-adult", "cord compression")} first.</li></ul>`)}
${box("bt", "Bhutan note", `<p>We found no study of HTLV-1 in Bhutan and no section in the national treatment guideline.${r(28)} The virus seems rare in our region. Confirming tests may have to be sent outside the country.</p>`)}
` },

{ id: "overview", title: "What it is, where it is found", html: `
<p>At least 5–10 million people were thought to carry it in 2012; the true figure is unknown because much of the world has not been tested.${r(1)} It occurs in clusters: one district may have many carriers and the next none.</p>
<h3>Places with more infection</h3>
<p>South-western Japan, the Caribbean, parts of South America (Brazil, Peru, Colombia), West and Central Africa, north-east Iran, Romania, Melanesia and central Australia. In remote central Australia nearly half of adults over 45 were positive in one survey.${r(4)}</p>
<h3>What is known in South Asia</h3>
${tbl(["Place", "Tested", "Result"], [
[`Nepal, 1987 ${r(6)}`, `676 villagers`, `None positive`],
[`Nepal, 1992 ${r(7)}`, `413 people in Chitwan, Dhapakhel and Kathmandu`, `9 reactive at screening, none confirmed`],
[`Nepal, 2004 ${r(8)}`, `103 Sherpas`, `None positive`],
[`Delhi, 2003 ${r(9)}`, `114 donors without HIV`, `None confirmed. Older screening tests gave false positives`],
[`Pune, 2004–05 ${r(10)}`, `10,000 blood donors`, `18 reactive (0.18%), 14 positive by PCR. This counts HTLV-1 and 2 together`],
[`South India, 2012 ${r(11)}`, `Hospital series`, `3 patients with adult T-cell leukaemia or lymphoma`],
[`Bhutan`, `–`, `No data found`]])}
<p>Meaning: rare, but real. In a low-risk person a single reactive test is often false. A review of under-studied regions reaches the same view: India has few data.${r(5)}</p>
<h3>Lifetime risks</h3>
${tbl(["Disease", "Risk in carriers"], [
[`Adult T-cell leukaemia or lymphoma`, `About 5%.${r(1)} In Japan 6–7% of men and 2–3% of women ${r(4)}`],
[`Cord disease (HAM, also called TSP)`, `About 2–3% ${r(1, 17)}; from 0.25% in Japan to higher in Brazil ${r(17)}`],
[`Uveitis, infective dermatitis, lung and joint disease`, `Less well measured`]])}
<p>Infection in infancy carries the higher leukaemia risk, put at about 20% over a lifetime in a UK review.${r(16)} This is why prevention in babies matters most.</p>
` },

{ id: "patho", title: "How it works", html: `
${F.chart("From contact to disease", [
F.s("Infected T cells enter in milk, semen, vaginal fluid or blood"), F.a,
F.s("Virus passes from cell to cell and writes itself into the DNA"), F.a,
F.s("Infected cells multiply as families (clones). Almost no free virus in blood"), F.a,
F.d("Amount of viral DNA and the immune reply"), F.a,
F.b([["Low", F.ok("Carrier for life, well")], ["High, strong immune reply", F.e("Inflamed cord, eye, skin, lung")], ["One clone mutates", F.e("Adult T-cell leukaemia or lymphoma")]])])}
<ul>
<li><b>Why RNA tests fail.</b> There is hardly any free virus, so an HIV-style viral load on plasma is no use. Labs measure viral DNA in white cells: the proviral load.${r(12)}</li>
<li><b>Proviral load</b> is the best known marker of disease risk, and it stays fairly steady in one person.${r(12)}</li>
<li><b>Why worms spread.</b> The virus pulls immunity away from worm defence. Carriers had about 3 times the odds of strongyloides, 60 times the odds of severe disease, and 5 times the odds of failed treatment.${r(13)}</li>
<li><b>Plasma.</b> Cell-free plasma carries little or no risk; cell-containing blood does.${r(1)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Question", "What they say", "This page"], [
[`Breastfeed or not?`, `WHO fact sheet: formula where possible.${r(1)} Pan American advice prefers formula, and a short period below 3 months as second best.${r(3)} WHO advice for HIV favours breastfeeding with treatment, but no drug makes HTLV-1 milk safe`, `Formula only if acceptable, possible, affordable, lasting and safe. Otherwise breastfeed less than 3 months and then stop fully`],
[`Is under 3 months as safe as formula?`, `Pooled Japanese studies: no difference (risk ratio 0.72, 0.30–1.77); up to 6 months nearly tripled the risk.${r(14, 15)}`, `Likely close, but all data are from Japan, and a third of mothers were still breastfeeding at 3 months ${r(14)}`],
[`Do steroids help cord disease?`, `Expert group: offer low dose if worsening, pulse if fast; evidence is weak.${r(17)} Trial: markers improved, walking no better than dummy in slow disease.${r(18)}`, `Use for proven worsening, with a stop date for review`],
[`Mogamulizumab for cord disease?`, `Early trial without controls looked good.${r(19)} The controlled trial showed no gain in disability at 24 weeks.${r(20)}`, `Not standard care`],
[`First treatment of aggressive leukaemia?`, `Japan: intensive combined chemotherapy.${r(22)} International group and the UK: zidovudine with interferon for leukaemic types.${r(2, 21)}`, `A blood cancer centre decides`],
[`Symptom-free carrier: watch or discharge?`, `UK offers specialist follow-up.${r(2)} No trial shows that it saves lives`, `Once or twice a year if possible; always teach warning signs`]])}
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["Form", "Who and when", "What you see"], [
["Carrier", "Most people", "Nothing. Found by blood bank, family or pregnancy testing"],
["Cord disease (HAM/TSP)", `Mean onset 40–50 years ${r(4)}; can be a child`, "Slowly stiff, weak legs; low back or leg pain; urgency, slow stream or constipation, often early; few sensory signs; brisk jerks, upgoing toes"],
["Adult T-cell leukaemia or lymphoma", "Usually decades after infection in infancy", "Lumps, skin patches or nodules, big liver or spleen, high calcium (thirst, constipation, confusion), infections, odd-shaped T cells in blood"],
["Uveitis", "Any adult", `Floaters, misty vision, red or painful eye. Returns in about half ${r(23)}`],
["Infective dermatitis", `Child from about 18 months ${r(25)}`, "Wet, crusted, smelly eczema of scalp, behind ears, neck, armpits, groin; crusted nostrils; comes back when antibiotics stop"],
["Strongyloides", "Any carrier exposed to soil", "Itchy moving line on skin, belly pain, loose stool, cough; later fever, shock, bowel bacteria in blood"],
["Lung and joint", "Adults", "Widened airways with chronic cough; joint pain, dry eyes and mouth"]])}
<h3>Cord disease in more detail</h3>
<ul>
<li>Bladder trouble affects up to 80% and may come before leg weakness.${r(24)} Ask about it in any new “prostate” or “recurrent urine infection” patient with stiff legs.</li>
<li>About half need a wheelchair in the end.${r(2)}</li>
<li>Speed varies. A few lose walking within months; most change over years; some hardly change.${r(17)}</li></ul>
<h3>History to take</h3>
<p>Birthplace of the patient and mother, how long breastfed, partners, blood transfusion abroad, injected drugs, family with leukaemia or stiff legs, walking barefoot, past worm treatment. Ask gently and in private.</p>
` },

{ id: "ddx", title: "What else could it be?", html: `
${tbl(["Presentation", "Think of", "Key test"], [
["Slow stiff legs", P("cervical-spondylotic-myelopathy", "Neck cord disease") + ", " + P("cord-compression-adult", "compression") + ", " + P("potts-adult", "spinal TB"), "MRI whole spine"],
["Stiff legs with lost position sense", P("subacute-combined-degeneration", "B12 lack") + ", " + P("copper-deficiency", "copper lack"), "B12, copper"],
["Stiff legs, normal feeling, famine diet", P("lathyrism", "Lathyrism"), "Diet history"],
["Stiff legs in the family", P("hereditary-spastic-paraplegia", "Hereditary spastic paraplegia") + ". HTLV-1 also runs in families", "HTLV-1 test before gene tests"],
["Stiff legs with speech or arm trouble", P("primary-lateral-sclerosis", "Primary lateral sclerosis") + ", " + P("mnd-adult", "motor neurone disease"), "EMG, time"],
["Attacks that come and go", P("ms-adult", "Multiple sclerosis"), "MRI brain and cord"],
["Cord disease with risk of sex infection", P("hiv-adult", "HIV") + ", " + P("syphilis", "syphilis"), "HIV and syphilis tests"],
["High lymphocytes", P("lymphocytosis-approach", "Other lymphoid diseases"), "Film, flow cytometry"],
["Skin patches and nodules", P("cutaneous-t-cell-lymphoma", "Skin T-cell lymphoma"), "Biopsy and HTLV-1 test"],
["Uveitis", "TB, syphilis, sarcoid, Behçet disease; see " + P("uveitis", "uveitis"), "Chest X-ray, syphilis, HIV, HTLV-1"],
["Crusted scalp in a child", P("eczema", "Eczema") + ", " + P("scabies-adult", "scabies") + ", ringworm, head lice", "Skin scrape; HTLV-1 of the mother first"]])}
` },

{ id: "invest", title: "Testing and confirmation", html: `
${F.chart("From screening to answer", [
F.s("Screening antibody test (ELISA or similar) for HTLV-1 and 2"), F.a,
F.b([["Not reactive", F.ok("No infection, unless contact was recent")], ["Reactive, on repeat too", F.s("Western blot or line immunoassay")]]), F.a,
F.b([["HTLV-1", F.e("Confirmed. Counsel, test contacts")], ["HTLV-2", F.s("Different virus, far less disease")], ["Unclear or negative", F.s("PCR for viral DNA on whole blood; repeat later")]])])}
<ul>
<li>Use the word “reactive”, not “positive”, until confirmed. In Nepal 9 were reactive and none true.${r(7)}</li>
<li>How long after contact antibody appears was not clear in the sources read. If exposure was recent, repeat the test later and ask the laboratory when.</li>
<li>Babies carry the mother's antibody. Test at 18 months; earlier, only PCR can tell. Japan tests at 3 years.${r(16)}</li>
<li>Send whole blood for PCR, not plasma. Ask the laboratory first.</li></ul>
<h3>After confirmation</h3>
${tbl(["Test", "Who", "Why"], [
["Full examination, full count and film", "All", "Abnormal T cells, high lymphocytes"],
["Calcium, LDH, creatinine, albumin, liver tests", "All", "Leukaemia clue and baseline"],
["Strongyloides antibody and several stool samples", "All", "One stool test misses about three in four. See " + P("strongyloidiasis", "strongyloidiasis")],
["HIV, hepatitis B and C, syphilis", "All", "Shared routes of spread"],
["Proviral load", "If a laboratory can do it", "Risk marker. We found no agreed cut-off in the sources read"],
["MRI brain and spine, B12, spinal fluid with HTLV-1 antibody", "Leg or bladder signs", "Exclude other causes."],
["Bladder scan, urine culture", "Urine symptoms", "Left-over urine, infection"],
["Flow cytometry, biopsy of node or skin, CT, marrow", "Lumps, skin nodules, high lymphocytes", "Type and stage of lymphoma"],
["Slit lamp and dilated eye examination", "Any eye symptom", "Vitreous haze, inflamed vessels"]])}
<h3>Criteria for cord disease</h3>
<p>Slowly worsening weakness of both legs from a cord cause, with HTLV-1 antibody in blood and in spinal fluid, and no other cause.${r(25)}</p>
` },

{ id: "staging", title: "Grading and risk", html: `
<h3>Cord disease: speed decides treatment</h3>
${tbl(["Type", "Meaning", "Plan " + `${r(17)}`], [
["Fast", "Within 3 months: can no longer run or climb stairs unaided, needs another aid, or the 10-metre walk takes at least 30% longer", "Steroid pulse early, then a low dose"],
["Slow", "Not fast, but the 10-metre walk takes at least 10% longer over 3 months", "Low-dose prednisolone can be offered; experts also allow a steroid pulse first"],
["Very slow or still", "No real change", "Watch. No steroid"]])}
<p>Measure the same way each time: a 10-metre walk in seconds, number of sticks, and left-over urine.</p>
<h3>Adult T-cell leukaemia or lymphoma: four types</h3>
${tbl(["Type", "Behaviour", "Alive at 4 years in Japan " + `${r(22)}`], [
["Acute", "Blood, organs, high calcium. Aggressive", "17%"],
["Lymphoma", "Nodes, few blood cells. Aggressive", "20%"],
["Chronic, with high LDH, low albumin or high urea", "Treated as aggressive", "27%"],
["Chronic without these", "Slow", "62%"],
["Smouldering", "Few abnormal cells, skin or lung", "60%"]])}
<h3>Calculator: what to do next</h3>
<div class="calc" data-calc="htlvnext"></div>
` },

{ id: "manage", title: "Treatment, step by step", html: `
<h3>Newly confirmed carrier without symptoms</h3>
<ol>
<li>Explain in private: a lifelong virus, not HIV, most people stay well.</li>
<li>Look for disease: walk, jerks, bladder, skin, nodes, eyes, count, calcium.</li>
<li>Test for strongyloides and treat if found.</li>
<li>Offer tests to the partner, children and mother.</li>
<li>No HIV drugs and no interferon for a healthy carrier. No drug is proven to clear the virus.</li>
<li>Write it in the record: “HTLV-1 carrier. Check strongyloides before steroids, chemotherapy or transplant.”</li></ol>
<h3>Cord disease</h3>
${tbl(["Step", "Do", "Notes"], [
["1", "MRI to exclude compression; B12, HIV, syphilis", "Before any steroid"],
["2", "Test and treat strongyloides; exclude leukaemia or lymphoma; check TB, HIV, hepatitis B and C, syphilis, sugar", "If the patient is worsening fast, give ivermectin without waiting for results"],
["3", "Judge the speed", "Walk test over weeks or months"],
["4", "Fast: methylprednisolone pulse, then prednisolone", "Doses below"],
["5", "Slow: offer prednisolone 5 mg a day", "Stop if no benefit after an agreed trial, such as 3–6 months"],
["6", "Stiffness, pain, bladder, bowel, skin, sex life, mood", "Helps every patient. See " + P("spasticity-management", "spasticity") + ", " + P("neurogenic-bladder", "bladder") + ", " + P("neuropathic-pain", "nerve pain")],
["7", "Physiotherapy, sticks, ankle supports, home changes", "From the first visit"]])}
<p>HIV drugs do not help cord disease, and interferon is not a first choice.${r(17)}</p>
<h3>Leukaemia or lymphoma</h3>
<ul>
<li><b>First hours.</b> Check calcium, potassium, kidneys, infection. Treat ${P("hypercalcaemia", "high calcium")} with saline and the plan on that page. Watch for tumour breakdown when treatment starts.</li>
<li><b>Treat strongyloides first</b> or at the same time.</li>
<li><b>Aggressive types.</b> Intensive chemotherapy, early referral for donor stem cell transplant; zidovudine with interferon alpha is an option for leukaemic types.${r(21, 22)} Spinal fluid treatment is added to protect the brain.${r(21)}</li>
<li><b>Slow types.</b> Japan advises watching until they change.${r(22)}</li>
<li><b>Avoid</b> using a brother or sister who carries HTLV-1 as a donor if another donor exists.${r(21)}</li></ul>
<h3>Uveitis</h3>
<p>Eye doctor within a day or two. Steroid drops first; injection beside the eye or tablets if that fails; about 3 in 10 need steroid by mouth or drip.${r(23)} Check thyroid: Graves disease is linked.${r(23)} Doses are on the ${P("uveitis", "uveitis")} page.</p>
<h3>Strongyloides</h3>
<p>See ${P("strongyloidiasis", "the full page")}. In carriers the usual treatment fails more often, so give the full dose, repeat it after 2 weeks, and check stool afterwards.</p>
<h3>Bhutan: who does what</h3>
${tbl(["Level", "Can do", "Refer"], [
["PHC / 10-bedded", "Notice stiff legs with bladder trouble, crusted scalp, severe worms; advise on footwear and condoms", "All suspected cases"],
["District hospital", "Count, film, calcium, stool tests, HIV and syphilis, physiotherapy, baclofen", "Confirmation, MRI, eye or skin disease"],
["JDWNRH", "MRI, spinal fluid, biopsy, blood specialist, eye care, arranging outside tests", "Stem cell transplant and most leukaemia drugs need a centre outside the country"]])}
<p>Local practice may differ.</p>
` },

{ id: "drugs", title: "Medicines with doses", html: `
${tbl(["Drug and use", "Adult", "Child", "Limits and notes"], [
[`${dr("methylprednisolone", "Methylprednisolone")} IV: fast cord disease`, `1 g once a day for 3–5 days ${r(17, 18)}`, `No dose for this disease found. Child neurologist`, `Mix the powder with its own liquid, then add to 5% dextrose or normal saline. At least 30 minutes; more than 500 mg in under 10 minutes has stopped hearts.${r(30)} The label sets no fixed final strength. Check pulse, pressure and sugar. Listed as 500 mg vials ${r(29)}`],
[`${dr("prednisolone", "Prednisolone")} by mouth, after the pulse or in its place`, `0.5 mg/kg once a day for up to 14 days,${r(17)} then down. In the trial: 20 mg by week 4 and 5 mg by week 24 ${r(18)}`, `No dose found`, `Single and daily limit: below 60 mg.${r(17)} Never stop suddenly`],
[`Prednisolone, slow cord disease`, `5 mg once a day. Experts accept up to 4 years if it helps ${r(17)}`, `No dose found`, `Review at 3–6 months. Bone, sugar, pressure, eye checks`],
[`${dr("ivermectin", "Ivermectin")} by mouth: strongyloides. Not in the Bhutan list ${r(29)}`, `200 micrograms/kg once a day for 1–2 days; repeat after 2 weeks in carriers, as in the studies ${r(13)}`, `Same dose from 15 kg ${r(34)}`, `Single dose by weight: 12 mg at 60 kg. No fixed upper dose was found in the sources read. Safety under 15 kg is not shown, and it should not be used in pregnancy without specialist advice ${r(34)}. Spread through the body: daily until clear; see ${P("strongyloidiasis", "strongyloidiasis")}`],
[`${dr("albendazole", "Albendazole")} by mouth, if no ivermectin`, `400 mg twice a day for 7 days`, `See the strongyloidiasis page`, `Works less well, above all in carriers ${r(13)}. Most in a day 800 mg. Not in early pregnancy`],
[`${dr("baclofen", "Baclofen")} by mouth: stiffness`, `5 mg three times a day, up every 3 days; most in one dose 20 mg, most in a day 80 mg ${r(31)}`, `From 33 kg: 0.3 mg/kg a day in 2–4 doses; most in a day 40 mg under 8 years, 60 mg from 8 years ${r(32)}`, `Never stop suddenly. About 5 mg a day in kidney disease ${r(32)}`],
[`Oxybutynin by mouth: urgency`, `5 mg 2–3 times a day; most in one dose 5 mg, in a day 20 mg ${r(33)}`, `Over 5 years: 5 mg twice a day; most in a day 15 mg ${r(33)}`, `Check left-over urine first; it can block the bladder. Not with urine retention or untreated narrow-angle glaucoma ${r(33)}. In the list as 2.5 mg tablets ${r(29)}. Start at 2.5 mg in older people`],
[`Co-trimoxazole by mouth: infective dermatitis (${dr("cotrimoxazole", "drug card")})`, `Brazilian clinic, 12 adults: 400/80 mg every 12 hours for 15 days, then half the dose until one month after the skin clears ${r(26)}`, `It is the drug of choice,${r(25)} but no dose for this disease in children was found. Ask the child specialist. Never under 2 months of age ${r(35)}`, `Most in one dose in that series: 400/80 mg, in a day 800/160 mg. Needs months of treatment: check blood count and kidneys. Stop for any rash. Not in severe liver disease ${r(35)}`]])}
${box("blue", "Worked sums", `<p><b>Prednisolone, 60 kg, fast disease, no drip steroid available:</b> 0.5 × 60 = 30 mg once a day for up to 14 days, then step down.</p><p><b>Ivermectin, 60 kg:</b> 200 × 60 = 12,000 micrograms = 12 mg once a day for 1–2 days, again after 2 weeks. <b>Child 20 kg:</b> 4 mg.</p>`)}
${box("red", "Before any steroid", `<ul><li>Strongyloides: test, and treat if there is any doubt. Steroids can let the worms spread and kill.</li><li>Adult T-cell leukaemia or lymphoma must be excluded first: film, calcium, nodes, skin.${r(17)}</li><li>TB, HIV, hepatitis B and C, syphilis,${r(17)} diabetes, active infection.</li><li>Tell the patient not to stop suddenly, and give a written plan.</li></ul>`)}
<h3>What the steroid trial showed</h3>
<p>In Japan, 8 people with fast disease got tablets with or without a 3-day drip. At 2 weeks disability had fallen by a grade in 4 of 4 with the drip and 0 of 4 without. Counting faster walking too: 4 of 4 against 1 of 4. In 30 people with slow disease, walking time improved 14% on prednisolone and 6% on a dummy, a gap that may be chance.${r(18)} So benefit looks likely in fast disease, but the numbers are tiny. In slow disease it is small or unsure.</p>
<h3>Specialist drugs, not in the Bhutan list</h3>
${tbl(["Drug", "Use", "Evidence"], [
["Mogamulizumab", "Some leukaemias; cord disease only in trials", `Cord trial: 0.3 mg/kg by drip every 12 weeks. Viral DNA fell 59%, no gain in disability; rash in 69% ${r(20)}`],
["Zidovudine with interferon alpha", "Leukaemic types", `Zidovudine 600–900 mg a day in reports.${r(21)} The list holds zidovudine for HIV, not interferon ${r(29)}. Blood cancer centre only`]])}
` },

{ id: "populations", title: "Pregnancy, breastfeeding, children, donors", html: `
<h3>Breastfeeding</h3>
${tbl(["Feeding", "Babies infected"], [
["Breastfed, any length", `17.5% (414 of 2,365) ${r(15)}; WHO gives 20–30% ${r(1)}`],
["Formula only", `4.3% (124 of 2,873) ${r(15)}. A few are infected in the womb or at birth`],
["Breastfed under 3 months", `About the same as formula in Japanese studies ${r(14)}`],
["Breastfed up to 6 months", `Nearly 3 times the formula risk ${r(14)}`],
["Milk frozen at −20 °C for 24 hours or more, then thawed", `Looked as good as formula, but few babies were studied ${r(14)}`]])}
${box("bt", "How to advise a mother here", `<p>Formula prevents about 85% of infections,${r(15)} but unsafe water, cost or stopping halfway can harm a baby more. Ask five things: is it acceptable, possible, affordable, lasting and safe for 6 months? If all are yes, advise formula from birth. If not, breastfeed only, stop fully before 3 months, and help her to stop, since many find it hard.${r(14)} Do not mix this up with HIV advice: see ${P("hiv-pregnancy", "HIV in pregnancy")} and ${P("breastfeeding", "breastfeeding")}. Never let another carrier feed the baby.</p>`)}
<ul>
<li><b>Birth.</b> Normal birth is fine for most. A UK group suggests planned caesarean and HIV-type drugs only for very high viral load or leukaemia; they say the evidence is thin.${r(16)}</li>
<li><b>Baby.</b> Antibody test at 18 months.${r(16)} Usual vaccines.</li>
<li><b>Screening all pregnant women</b> makes sense where the virus is common. We found no reason to start it in Bhutan without a survey.</li></ul>
<h3>Children</h3>
<ul>
<li><b>Infective dermatitis.</b> Needs eczema at two or more of the usual sites, crusted or runny nose, and a positive HTLV-1 test.${r(25)} It relapses when antibiotics stop.</li>
<li>About half of affected children in Bahia, Brazil also developed cord disease (47–54%).${r(26, 27)} Check walking and bladder at every visit.</li>
<li>Test the mother first. If she is negative, infection at birth is very unlikely.</li></ul>
<h3>Blood, organs, sex</h3>
<ul>
<li>A carrier must never donate blood, organs, semen or milk. Whether donors are screened differs by country; no Bhutan rule was found.</li>
<li>Donor screening and filtering out white cells have cut spread by blood where they are used.${r(4)} Plasma without cells has little or none.${r(1)}</li>
<li>Condoms lower spread. In a Japanese couple study a male carrier passed it on about 4 times as often as a female carrier.${r(14)} A couple who want a child need personal advice.</li>
<li>Do not share needles, blades or tattoo tools.</li></ul>
${tbl(["Group", "Points"], [
["Older carriers", `In Japan leukaemia begins at a middle age of about 67 years ${r(4)}. Falls with cord disease`],
["With HIV", "Treat HIV in the usual way. Plan feeding of a baby with a specialist, since HIV drugs do not make the milk safe for HTLV-1"],
["Before transplant, chemotherapy or biologic drugs", "Treat strongyloides; tell the specialist"],
["Health workers", "After a needle injury rinse, report, and take baseline tests. No drug is proven. Some UK specialists advise raltegravir with tenofovir and emtricitabine for 4 weeks after a serious exposure, on laboratory evidence only " + r(2) + ". Call an HIV specialist the same day"]])}
<p>Points without a reference are general practice.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
<h3>Worked case: the retired seaman with a weak stream</h3>
<p>A 58-year-old man has been treated for 2 years for an “enlarged prostate”. He now drags both legs and uses a stick. He worked on ships for 20 years. Knee jerks are brisk, toes go up, feeling is nearly normal. Left-over urine is 250 mL. He also has itchy skin and eosinophils of 14%.</p>
<ol>
<li><b>Where is the lesson?</b> In the cord, not the prostate. MRI whole spine: no compression.</li>
<li><b>Tests?</b> B12, HIV, syphilis, HTLV-1 and strongyloides.</li>
<li><b>Result.</b> HTLV-1 screening reactive, line immunoassay confirms. Stool shows strongyloides larvae.</li>
<li><b>Steroid today?</b> No. Ivermectin first: at 60 kg, 12 mg a day for 2 days, again after 2 weeks.</li>
<li><b>Speed?</b> His 10-metre walk went from 12 to 15 seconds over 6 months: 25% slower, but not fast by the rule above: slow and worse.</li>
<li><b>Plan.</b> Offer prednisolone 5 mg a day with review at 3–6 months, baclofen at night, bladder care with clean catheter if urine stays high, physiotherapy.</li>
<li><b>Family.</b> Wife and children offered testing; condoms; no blood donation.</li></ol>
${tbl(["Situation", "Approach"], [
["Blood bank calls: donor reactive, no risk", "Likely false. Hold donation, confirm, do not label"],
["Carrier with E. coli meningitis", "Think strongyloides spread. Stool, sputum, ivermectin daily, antibiotics"],
["Mother 6 weeks after birth learns she is a carrier", "No blame. Plan to stop before 3 months if formula is safe"],
["Carrier with calcium 3.4 mmol/L and nodes", "Leukaemia or lymphoma until shown otherwise; saline, film, biopsy"],
["Mild stiff legs, unchanged for 5 years", "No steroid. Stretch, bladder care, yearly walk test"]])}
` },

{ id: "complications", title: "Complications and outlook", html: `
${tbl(["Problem", "Clue", "Action"], [
["Strongyloides spread", "Fever, cough, shock, gut bacteria in blood", "Daily ivermectin, antibiotics"],
["Loss of walking", `About half with cord disease ${r(2)}`, "Early rehabilitation"],
["Blocked bladder, kidney damage", "High left-over urine, infections", "Catheter plan"],
["Pressure sores", "Chair-bound", P("pressure-ulcer", "Pressure care")],
["Vision loss", "Repeated uveitis, glaucoma, cataract", "Eye review"],
["Steroid harm", "Sugar, bone, infection", "Lowest dose, review"],
["Early death from leukaemia", "Acute type", "Fast referral, comfort care when needed"],
["Stigma, divorce, low mood", "Secrecy", "Joint counselling"]])}
<p><b>Outlook.</b> Most carriers live a normal life. Aggressive leukaemia has a poor outlook, with about 1 in 5 alive at 4 years.${r(22)}</p>
` },

{ id: "followup", title: "Counselling and follow-up", html: `
${tbl(["Who", "How often", "What"], [
["Well carrier", "Every 6–12 months", "Warning signs, walk, skin, nodes, count and film, calcium, LDH"],
["High viral load, abnormal cells or family leukaemia", "Every 3–6 months", "Same, with a blood specialist"],
["Cord disease", "Every 3 months at first, then 6-monthly", "10-metre walk, bladder scan, spasms, mood, steroid harm"],
["After strongyloides treatment", "2–4 weeks, then as the page advises", "Repeat stool"],
["Exposed baby", "18 months", "Antibody test"]])}
<p>Apart from the strongyloides and baby checks, these intervals are practical; no study sets them.</p>
<h3>What to say</h3>
<ul>
<li>“This is not HIV. Nine in ten people or more never get a serious disease from it.”</li>
<li>“You cannot pass it on by hugging, sharing food, cups, toilets or work.”</li>
<li>“Nobody can tell when you got it. Most carriers got it as a baby. It is not proof that a partner was unfaithful.”</li>
<li>“Wear shoes outdoors. Tell every doctor before steroids or chemotherapy.”</li>
<li>“Come back for stiff legs, bladder trouble, new lumps, skin sores, great thirst, fever, or misty vision.”</li></ul>
<p>Keep the result private. Share it only with consent, or as the law requires.</p>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Confirmed HTLV-1: what now?", [
F.s("Confirmed by blot, line immunoassay or PCR"), F.a,
F.s("Count and film, calcium, LDH, strongyloides, HIV, hepatitis B and C, syphilis"), F.a,
F.d("Any symptom or abnormal test?"), F.a,
F.b([["No", F.ok("Carrier: counsel, contacts, review every 6–12 months")], ["Yes", F.d("Which system?")]]), F.a,
F.b([["Legs, bladder", F.s("MRI, then grade the speed; steroid only if worsening")], ["Nodes, skin, calcium", F.e("Biopsy and blood specialist now")], ["Eye", F.s("Eye doctor within 1–2 days")], ["Worms, sepsis", F.e("Ivermectin now")]])])}
` },

{ id: "pearls", title: "Pearls and common mistakes", html: `
${tbl(["Mistake", "Why it harms", "Do this"], [
["Telling a person they are infected after one test", "Often false here; broken families", "Confirm first"],
["Asking for a plasma viral load", "Falsely negative", "Antibody, then PCR on whole blood"],
["Steroids before strongyloides treatment", "Fatal spread", "Test and treat first"],
["Calling early bladder trouble prostate disease", "Years lost", "Check jerks and toes"],
["Giving HIV drugs to carriers", "No benefit shown", "Follow up"],
["Telling every mother to use formula", "Diarrhoea and hunger", "Ask the five questions"],
["Missing calcium in a confused carrier", "Treatable death", "Same-day calcium"]])}
<ul><li>Stiff legs plus an early bladder problem should always bring HTLV-1 to mind.</li><li>A worm that keeps coming back is a reason to test for HTLV-1.</li></ul>
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How is HTLV-1 spread?", "Breast milk, sex, blood containing cells, shared needles and organ transplant. Not by casual contact.")}
${qa("Student", "Name four diseases linked with it.", "Cord disease (HAM/TSP), adult T-cell leukaemia or lymphoma, uveitis, and infective dermatitis. Severe strongyloides infection is also linked.")}
${qa("Student", "Why is plasma RNA not used for diagnosis?", "Almost no free virus is in the blood. The virus sits as DNA inside T cells.")}
${qa("Intern / MO", "A donor is reactive on screening. What do you say?", "The test needs confirming and is often false in our region. Hold donation and send a blot, line immunoassay or PCR.")}
${qa("Intern / MO", "What must you check before giving steroids to a carrier?", "Strongyloides above all. Exclude adult T-cell leukaemia or lymphoma. Then TB, HIV, hepatitis B and C, syphilis and sugar.")}
${qa("Intern / MO", "Ivermectin dose at 60 kg?", "200 micrograms/kg, so 12 mg once a day for 1–2 days, repeated after 2 weeks in a carrier.")}
${qa("Intern / MO", "When do you test the baby of a carrier by antibody?", "At 18 months, when the mother's antibody has gone.")}
${qa("Specialist", "How do you treat fast cord disease?", "After excluding compression and treating strongyloides: methylprednisolone 1 g a day for 3–5 days, then prednisolone 0.5 mg/kg for up to 14 days and down to about 5 mg a day.")}
${qa("Specialist", "What did the controlled trial of mogamulizumab show in cord disease?", "Viral DNA and spinal fluid markers fell, but disability at 24 weeks was no better than with a dummy drug. Rash was common.")}
${qa("Specialist", "Which leukaemia types may be watched?", "Smouldering, and chronic without high LDH, low albumin or high urea. Acute, lymphoma and the other chronic type need treatment.")}
${qa("Specialist", "How strong is the case for breastfeeding under 3 months?", "Pooled Japanese studies show no clear difference from formula, but all came from Japan, numbers were small, and a third of mothers could not stop in time.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">World Health Organization. Human T-lymphotropic virus type 1: fact sheet, 24 December 2025. <a href="https://www.who.int/news-room/fact-sheets/detail/human-t-lymphotropic-virus-type-1" target="_blank" rel="noopener">link</a></li>
<li id="ref-2">UK Health Security Agency. HTLV: guidance, data and analysis, updated 20 August 2026. <a href="https://www.gov.uk/guidance/human-t-cell-lymphotropic-virus-htlv-types-1-and-2" target="_blank" rel="noopener">link</a></li>
<li id="ref-3">Meybeck A, et al. Emerging risk for human T-cell leukemia virus type 1 transmission with HIV-positive breastfeeding support. Emerg Infect Dis 2026;32(7). <a href="https://doi.org/10.3201/eid3207.251525" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Noori B, et al. Epidemiology and clinical outcomes of HTLV-1: a comprehensive narrative review of endemic and nonendemic regions. Can J Infect Dis Med Microbiol 2026. <a href="https://doi.org/10.1155/cjid/8667755" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Mardnaybin H, et al. Global epidemiology of HTLV: under-reported and under-studied regions. North Clin Istanb 2025. <a href="https://doi.org/10.14744/nci.2025.23571" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Nakashima K, et al. Human T-lymphotropic virus type-I, and hepatitis A, B and C viruses in Nepal: a serological survey. J Trop Med Hyg 1995;98:347–50. <a href="https://europepmc.org/article/MED/7563265" target="_blank" rel="noopener">link</a></li>
<li id="ref-7">Ishida T, et al. A seroepidemiological study of HTLV-1 infection in Nepal. Scand J Infect Dis 1992;24:399–400. <a href="https://doi.org/10.3109/00365549209061352" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Chiba H, et al. An epidemiological study of HBV, HCV and HTLV-I in Sherpas of Nepal. Asian Pac J Cancer Prev 2004;5:370–3. <a href="https://europepmc.org/article/MED/15546239" target="_blank" rel="noopener">link</a></li>
<li id="ref-9">Singh R, Thomas R. A comparative evaluation of prevalence of HTLV-1 antibodies in blood donors in Delhi India by PAT and LIA method. J Commun Dis 2003;35:263–5. <a href="https://europepmc.org/article/MED/15909754" target="_blank" rel="noopener">link</a></li>
<li id="ref-10">Kumar H, Gupta PK. Is seroprevalence of HTLV-I/II among blood donors in India relevant? Indian J Pathol Microbiol 2006. <a href="https://europepmc.org/article/MED/17183844" target="_blank" rel="noopener">link</a></li>
<li id="ref-11">Ahmed F, et al. HTLV 1 associated adult T cell lymphoma/leukemia: three cases from non-endemic region of south India. Indian J Pathol Microbiol 2012;55:92–6. <a href="https://doi.org/10.4103/0377-4929.94870" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Bangham CRM, Matsuoka M. Primer: human T-cell leukemia virus type 1 (HTLV-1). J Virol 2026. <a href="https://doi.org/10.1128/jvi.01183-26" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Ye L, et al. Human T-cell lymphotropic virus type 1 and Strongyloides stercoralis co-infection: a systematic review and meta-analysis. Front Med 2022;9:832430. <a href="https://doi.org/10.3389/fmed.2022.832430" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Itabashi K, et al. How can we prevent mother-to-child transmission of HTLV-1? Int J Mol Sci 2023;24:6961. <a href="https://doi.org/10.3390/ijms24086961" target="_blank" rel="noopener">doi</a></li>
<li id="ref-15">Rosadas C, Taylor GP. Current interventions to prevent HTLV-1 mother-to-child transmission and their effectiveness: a systematic review and meta-analysis. Microorganisms 2022;10:2227. <a href="https://doi.org/10.3390/microorganisms10112227" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Barr RS, et al. A review of the prevention of mother-to-child transmission of HTLV-1 with a proposed management algorithm. Front Med 2022;9:941647. <a href="https://doi.org/10.3389/fmed.2022.941647" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Araujo A, et al. Management of HAM/TSP: systematic review and consensus-based recommendations 2019. Neurol Clin Pract 2021;11:49–56. <a href="https://doi.org/10.1212/CPJ.0000000000000832" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Yamauchi J, et al. Efficacy of corticosteroid therapy for HTLV-1-associated myelopathy: a randomized controlled trial (HAMLET-P). Viruses 2022;14:136. <a href="https://doi.org/10.3390/v14010136" target="_blank" rel="noopener">doi</a></li>
<li id="ref-19">Sato T, et al. Mogamulizumab (anti-CCR4) in HTLV-1-associated myelopathy. N Engl J Med 2018;378:529–38. <a href="https://doi.org/10.1056/nejmoa1704827" target="_blank" rel="noopener">doi</a></li>
<li id="ref-20">Sato T, et al. Multicenter, randomized, double-blind, placebo-controlled phase 3 study of mogamulizumab in HTLV-1-associated myelopathy. J Neurol 2024. <a href="https://doi.org/10.1007/s00415-024-12239-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-21">Cook LB, et al. Revised adult T-cell leukemia-lymphoma international consensus meeting report. J Clin Oncol 2019. <a href="https://doi.org/10.1200/JCO.18.00501" target="_blank" rel="noopener">doi</a></li>
<li id="ref-22">Japanese Society of Hematology. Practical guidelines for hematological malignancies 2023: adult T-cell leukemia–lymphoma. Int J Hematol 2025. <a href="https://doi.org/10.1007/s12185-025-04011-2" target="_blank" rel="noopener">doi</a></li>
<li id="ref-23">Kamoi K, et al. Updates on HTLV-1 uveitis. Viruses 2022;14:794. <a href="https://doi.org/10.3390/v14040794" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Araujo AQC, Silva MTT. Expanding the neurological spectrum of HTLV-1 beyond HAM/TSP: a contemporary perspective. Lancet Reg Health Am 2026. <a href="https://doi.org/10.1016/j.lana.2025.101347" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Steglich RB, et al. HTLV-1-associated infective dermatitis and probable HTLV-1-associated myelopathy in an adolescent female. An Bras Dermatol 2015. <a href="https://doi.org/10.1590/abd1806-4841.20153462" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">Souza LS, et al. Comparison between juvenile and adulthood infective dermatitis associated with HTLV-1. PLoS Negl Trop Dis 2020. <a href="https://doi.org/10.1371/journal.pntd.0008241" target="_blank" rel="noopener">doi</a></li>
<li id="ref-27">Batista ES, et al. HTLV-1 proviral load in infective dermatitis associated with HTLV-1. PLoS Negl Trop Dis 2019. <a href="https://doi.org/10.1371/journal.pntd.0007705" target="_blank" rel="noopener">doi</a></li>
<li id="ref-28">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024: searched; no section on HTLV-1.</li>
<li id="ref-29">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-30">US prescribing information: methylprednisolone sodium succinate (read Jan 2027).</li>
<li id="ref-31">US prescribing information: baclofen tablets (read Jan 2027).</li>
<li id="ref-32">UK summary of product characteristics: baclofen tablets (read Jan 2027). <a href="https://www.medicines.org.uk/emc/product/14297/smpc" target="_blank" rel="noopener">link</a></li>
<li id="ref-33">US prescribing information: oxybutynin tablets (read Jan 2027).</li>
<li id="ref-34">US prescribing information: ivermectin tablets (read Jan 2027).</li>
<li id="ref-35">US prescribing information: sulfamethoxazole and trimethoprim tablets (read Jan 2027).</li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Item", "Status", "Note"], [
["Read in full or the needed section", "<span class='pass'>Yes</span>", "1, 2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35"],
["Read as an abstract only", "<span class='flag'>Abstract</span>", "6, 7, 8, 9, 10, 11, 19"],
["Steroid doses", "<span class='pass'>Checked</span>", "International expert advice and the Japanese trial agree on 1 g pulses and 0.5 mg/kg"],
["Taken from other pages of this app", "<span class='flag'>Caution</span>", "Albendazole 400 mg twice a day, from the strongyloidiasis page. Ivermectin 200 micrograms/kg is there too, and matches the US label and the studies in reference 13"],
["One source only", "<span class='flag'>Caution</span>", "Co-trimoxazole schedule (one clinic, adults only); baby test at 18 months; oxybutynin doses"],
["No source", "<span class='flag'>Gap</span>", "Any Bhutan data or donor rule; time from infection to antibody; proviral load cut-off; child steroid dose; co-trimoxazole dose for a child with infective dermatitis; follow-up intervals"],
["Calculator", "<span class='pass'>Tested</span>", "htlvnext"]], "qc")}
` }
]
});
})();
