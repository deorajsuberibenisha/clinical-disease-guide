/* Fragile X syndrome and FMR1 premutation disorders (FXTAS, premature ovarian insufficiency) — children and adults.
   NEW page (batch N-46, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026:
   (1) Merck Manual Professional — Fragile X Syndrome (Powell-Hamilton, Sept 2025): FMR1 locus on X; most common inherited cause of
   intellectual disability and autism spectrum disorder; males more affected; unstable CGG triplet expansion; > 200 repeats = full
   mutation; 55–200 = premutation (risk of expansion in next generation); ~1/4000 males, 1/8000 females; premutation commoner; females
   less impaired; X-linked; old karyotype "fragile site" no longer seen — now a single-gene disorder; large protuberant ears, prominent
   chin and forehead, high-arched palate, macroorchidism after puberty, joint hyperextensibility, mitral valve prolapse; mild–moderate
   intellectual disability; autistic features — perseverative speech and behaviour, poor eye contact, social anxiety; premutation women
   — premature ovarian failure (menopause sometimes mid-30s); premutation men and women at risk of FXTAS; often not suspected until
   school age unless family history; test boys with ASD + intellectual disability, especially with affected maternal relatives; PCR +
   Southern blot (repeat size and methylation); multigene panel including FMR1; early intervention, speech and language and occupational
   therapy; stimulants, antidepressants, anxiolytics (eg sertraline).
   (2) Merck — Fragile X-associated Tremor/Ataxia Syndrome (Rajput, Noyes; Mar 2026): premutation (stated there as 50–200 CGG);
   daughters but not sons of premutation men inherit it; their children have 50% chance of inheriting the premutation, which can expand
   to a full mutation from mother to child; risk rises with age and repeat number; late-adult onset; intention tremor often misdiagnosed
   as essential tremor, then ataxia, parkinsonism (resting tremor), dementia (short-term memory, slow thought, problem solving),
   depression, anxiety, hostility, mood lability; peripheral neuropathy, dysautonomia (orthostatic hypotension), late bladder/bowel loss;
   life expectancy ~5–25 years after motor onset; women milder, early menopause, infertility; ask about intellectually disabled
   grandchildren and daughters with early menopause/infertility; MRI — increased signal in middle cerebellar peduncles; genetic testing
   confirms; tremor — primidone, propranolol, topiramate, gabapentin, pregabalin, benzodiazepines, antiparkinsonian drugs; ~1/3000 men
   over 50; Klinefelter can mimic essential tremor.
   (3) MedlinePlus Genetics — Fragile X syndrome: speech/language delay by age 2; most males mild–moderate ID, about one-third of
   affected females; anxiety, hyperactivity, ADD; about one-third autistic features; seizures ~15% of males, ~5% of females; long narrow
   face, large ears, prominent jaw and forehead, flexible fingers, flat feet, macroorchidism; normal repeat 5 to about 40; > 200 silences
   FMR1 (no FMRP); 55–200 premutation — mostly normal intellect, may have mild features, anxiety, depression, learning problems; FXPOI
   and FXTAS; X-linked dominant; premutation expands only through women; men pass premutation only to daughters.
   Bhutan STG 2024: no fragile X section (grep 6 Dec 2026). NEML 2025: propranolol, fluoxetine, risperidone, diazepam, gabapentin listed;
   sertraline, primidone and methylphenidate not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "fragile-x-syndrome",
title: "Fragile X Syndrome and FMR1 Premutation (FXTAS, Ovarian Insufficiency)",
subtitle: "A boy with intellectual disability or autism, long face and big ears; a grandfather with new tremor and unsteadiness; a woman with menopause in her thirties — one FMR1 DNA test links them",
age: "Child + adult", specs: ["paeds", "neuro", "psych", "obg", "medicine"],
keywords: ["fragile X", "fragile X syndrome", "FXS", "FMR1", "CGG repeat", "premutation", "full mutation", "FMRP", "Martin-Bell syndrome", "macroorchidism", "intellectual disability genetic", "autism genetic cause", "FXTAS", "fragile X tremor ataxia", "middle cerebellar peduncle sign", "FXPOI", "premature ovarian insufficiency", "early menopause genetic", "X-linked", "genetic counselling"],
related: ["adhd-autism-child", "down-child", "epilepsy-child", "tremor-adult", "parkinsons-adult", "dementia-adult", "menopause-adult", "infertility-adult", "valvular-heart-disease", "sex-chromosome-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Child</h4><p>Speech delay by 2, mild–moderate intellectual disability, autistic features (poor eye contact, perseveration, social anxiety), hyperactivity; long face, large ears, prominent jaw, big testes after puberty ${r(1)} ${r(3)}.</p></div>
<div><h4>Older adult</h4><p>Late-onset intention tremor → ataxia → parkinsonism → dementia in a premutation carrier (FXTAS); MRI middle cerebellar peduncle signal ${r(2)}.</p></div>
<div><h4>Woman</h4><p>Premutation → premature ovarian insufficiency, menopause sometimes in the mid-30s; risk of a child with the full mutation ${r(1)} ${r(3)}.</p></div>
<div><h4>Test</h4><p>FMR1 DNA analysis (PCR + Southern blot for repeat size and methylation) — not a routine karyotype ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on fragile X ${r(4)}. FMR1 testing is not available in-country and needs a referral laboratory abroad ${LB.exp("FMR1 TEST ACCESS BHUTAN")}. Management is mainly developmental: speech, occupational therapy and inclusive schooling ${r(1)} ${LB.loc()}. NEML 2025 lists ${dr("propranolol")}, ${dr("fluoxetine")}, ${dr("risperidone")}, ${dr("diazepam")} and ${dr("gabapentin")}; sertraline, primidone and stimulants were not found ${r(5)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Gene", "<i>FMR1</i> on the X chromosome; makes FMRP (synapse development) " + r(3)],
["Frequency", "~1 in 4000 males, 1 in 8000 females; premutation is commoner " + r(1)],
["Importance", "Most common <b>inherited</b> cause of intellectual disability and autism (Down syndrome is commoner but usually not inherited) " + r(1) + " " + P("down-child", "Down syndrome")],
["Inheritance", "X-linked (dominant); males usually more severely affected " + r(3)],
["One gene, three conditions", "Full mutation → fragile X syndrome; premutation → FXTAS and fragile X-associated primary ovarian insufficiency (FXPOI) " + r(3)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>A CGG triplet in <i>FMR1</i> normally repeats about 5–40 times. Above 200 repeats (full mutation) the gene is methylated and silenced, so no FMRP is made and synaptic development fails. With 55–200 repeats (premutation) people are usually intellectually normal, but the unstable repeat can expand to a full mutation when passed on <b>by a mother</b>; a father passes his premutation unchanged to all his daughters and to none of his sons ${r(1)} ${r(3)} ${r(2)}. Risk of FXTAS rises with age and repeat number ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Lower limit of premutation", "55 repeats (Merck fragile X chapter, MedlinePlus) vs 50 (Merck FXTAS chapter) " + r(1) + " " + r(2) + " " + r(3)],
["Grey zone between normal (~40) and premutation (55)", "Not defined in the sources read " + LB.exp("FMR1 INTERMEDIATE ALLELE RANGE")],
["Karyotype", "Old 'fragile site' on karyotype is not seen with modern methods — use DNA testing " + r(1)],
["Medicines", "Stimulants, antidepressants, anxiolytics help some children; no disease-specific drug " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Fragile X syndrome (full mutation)</h4>
${tbl(["Domain", "Features"], [
["Development", "Speech and language delay by 2 years; mild–moderate intellectual disability in most males, about one-third of females " + r(3)],
["Behaviour", "Autistic features (~1/3): perseverative speech/behaviour, poor eye contact, social anxiety; hyperactivity, attention problems, anxiety " + r(1) + " " + r(3) + " " + P("adhd-autism-child", "ADHD/autism")],
["Face and body", "Long narrow face, large protuberant ears, prominent chin/jaw and forehead, high-arched palate; flexible joints, flat feet; macroorchidism after puberty " + r(1) + " " + r(3)],
["Heart", "Mitral valve prolapse " + r(1) + " " + P("valvular-heart-disease", "Valve disease")],
["Seizures", "~15% of males, ~5% of females " + r(3) + " " + P("epilepsy-child", "Epilepsy")]
])}
<h4>Premutation carriers</h4>
<ul>
<li><b>FXTAS</b> (mostly men, late adulthood): intention tremor, progressive ataxia, parkinsonism with rest tremor, then dementia; depression, anxiety, mood lability; neuropathy, orthostatic hypotension, late bladder/bowel loss ${r(2)} ${P("tremor-adult", "Tremor")}.</li>
<li><b>FXPOI</b>: premature ovarian failure, early menopause, infertility ${r(1)} ${r(2)} ${P("menopause-adult", "Menopause")}.</li>
<li>Some have mild physical features, anxiety, depression or learning problems ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Idiopathic autism / intellectual disability", "FMR1 test is part of the work-up, especially with affected maternal relatives " + r(1) + " " + P("adhd-autism-child", "Autism")],
["Down syndrome", "Characteristic face, usually sporadic; karyotype " + r(1) + " " + P("down-child", "Down syndrome")],
["Essential tremor (for FXTAS)", "Think FXTAS if ataxia or parkinsonism appears, or a grandchild has intellectual disability " + r(2) + " " + P("tremor-adult", "Tremor")],
["Parkinson disease", "FXTAS adds intention tremor, ataxia, neuropathy " + r(2) + " " + P("parkinsons-adult", "Parkinson disease")],
["Klinefelter syndrome", "Can cause tremor mimicking essential tremor " + r(2) + " " + P("sex-chromosome-disorders", "Sex chromosome disorders")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>FMR1 DNA analysis:</b> PCR + Southern blot to measure repeat size and methylation; multigene panels include FMR1 ${r(1)}.</li>
<li><b>Who to test:</b> boys with autism + intellectual disability (especially with affected maternal relatives); children with unexplained developmental delay; adults over 50 with tremor + ataxia; women with early menopause/infertility and a relevant family history ${r(1)} ${r(2)} ${LB.exp("FMR1 TEST INDICATIONS WOMEN")}.</li>
<li><b>FXTAS:</b> MRI may show increased signal in the middle cerebellar peduncles; genetic test confirms ${r(2)}.</li>
<li>Echo if a murmur suggests mitral valve prolapse ${r(1)} ${LB.exp("ECHO IN FRAGILE X")}.</li>
<li>EEG if seizures ${r(3)} ${LB.exp("EEG IN FRAGILE X")}.</li>
</ul>
` },

{ id: "staging", title: "FMR1 repeat interpreter", html: `<div class="calc" data-calc="fmr1rep"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Child with fragile X syndrome</h4>
<ul>
<li><b>Early intervention:</b> speech and language therapy, occupational therapy, developmental support; school support ${r(1)}.</li>
<li>Medicines for target symptoms: stimulants (attention/hyperactivity), antidepressants and anxiolytics such as sertraline (anxiety) — benefit in some children ${r(1)}.</li>
<li>Manage seizures, mitral valve prolapse as usual ${r(1)} ${r(3)}.</li>
<li><b>Genetic counselling</b> for the whole family: mother is usually a carrier; test her sisters and other maternal relatives ${r(2)} ${LB.exp("CASCADE TESTING SCOPE")}.</li>
</ul>
<h4>FXTAS</h4>
<ul>
<li>Tremor: primidone, ${dr("propranolol")}, topiramate, ${dr("gabapentin")}, pregabalin, benzodiazepines (${dr("diazepam")}) and/or antiparkinsonian drugs ${r(2)}.</li>
<li>Ask about grandchildren with intellectual disability and daughters with early menopause; offer counselling to the family ${r(2)}.</li>
<li>Support for dementia, mood, falls and dysautonomia ${r(2)} ${P("dementia-adult", "Dementia")}.</li>
</ul>
<h4>Women with premutation</h4>
<ul>
<li>Counsel about early menopause, fertility and the risk that the premutation expands in a child ${r(1)} ${r(3)} ${P("infertility-adult", "Infertility")}.</li>
<li>Prenatal or preconception genetic options ${LB.exp("FRAGILE X PRENATAL OPTIONS")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Stimulants (e.g. methylphenidate)", "Attention, hyperactivity — not on NEML " + r(1)],
["Sertraline / " + dr("fluoxetine"), "Anxiety, mood (SSRI) " + r(1) + " " + LB.exp("FLUOXETINE IN FRAGILE X")],
[dr("risperidone"), "Severe irritability/aggression in autism " + LB.exp("RISPERIDONE IN FRAGILE X")],
[dr("propranolol") + " / primidone", "FXTAS tremor " + r(2)],
[dr("gabapentin") + " / topiramate / pregabalin", "FXTAS tremor " + r(2)],
[dr("diazepam"), "Benzodiazepine for FXTAS tremor " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Girls:</b> usually milder; about one-third have intellectual disability ${r(3)}.</li>
<li><b>Adolescent boys:</b> macroorchidism appears after puberty ${r(1)}.</li>
<li><b>Grandparents:</b> when a child is diagnosed, ask whether grandparents have tremor/ataxia (FXTAS) ${r(2)}.</li>
<li><b>Premutation men:</b> all daughters carry it; sons do not ${r(2)} ${r(3)}.</li>
<li><b>Women with mid-30s menopause:</b> ask about family intellectual disability ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["4-year-old boy, speech delay, hand-flapping, poor eye contact; maternal uncle 'slow'", "FMR1 DNA test; developmental therapy; counsel mother " + r(1)],
["65-year-old man labelled essential tremor now unsteady and forgetful", "Ask about grandchildren with ID; MRI; FMR1 test for FXTAS " + r(2)],
["Woman, 34, amenorrhoea with high FSH; nephew has autism", "Consider FMR1 premutation (FXPOI); counsel re fertility and offspring risk " + r(1) + " " + r(3)],
["Family asks if the affected boy's father passed it on", "Father passes X only to daughters; boy's X came from his mother " + r(3)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Lifelong intellectual and behavioural needs; seizures; mitral valve prolapse ${r(1)} ${r(3)}.</li>
<li>FXTAS: life expectancy ~5–25 years after motor symptoms begin ${r(2)}.</li>
<li>FXPOI: infertility, early menopause ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Developmental and school review; behaviour and sleep ${r(1)} ${LB.exp("FRAGILE X FOLLOW-UP SCHEDULE")}.</li>
<li>Heart examination for murmur; seizure review ${r(1)} ${r(3)}.</li>
<li>FXTAS: tremor, gait, cognition, mood, BP lying/standing ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Developmental delay/autism, late-onset tremor-ataxia, or early menopause", [F.s("Family history: maternal relatives with ID, tremor, early menopause"), F.a, F.s("FMR1 DNA test (repeat size + methylation)"), F.a, F.d("CGG repeat number?"), F.a, F.b([["> 200", F.s("Fragile X syndrome: therapy + school support")], ["55–200", F.s("Premutation: FXTAS / FXPOI risk; expansion risk if female")]]), F.a, F.e("Genetic counselling and cascade testing for the family")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ordering only a karyotype", "Fragile site not seen on modern karyotype", "FMR1 DNA test " + r(1)],
["Treating grandfather's tremor as essential tremor for years", "FXTAS and family risk missed", "Ask about grandchildren/daughters " + r(2)],
["Telling a premutation father his sons are at risk", "Wrong counselling", "Only daughters inherit " + r(3)],
["Forgetting the mother", "Further affected children", "Counsel and test her " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Three physical signs of fragile X in a teenage boy?", "Long face, large protuberant ears, macroorchidism (also prominent jaw/forehead).")}
${qa("Registrar", "Repeat counts for premutation and full mutation?", "55–200 premutation (50 in one Merck chapter); > 200 full mutation.")}
${qa("Registrar", "Test of choice?", "FMR1 PCR + Southern blot for repeat size and methylation.")}
${qa("Specialist", "MRI sign of FXTAS?", "Increased signal in the middle cerebellar peduncles.")}
${qa("Specialist", "Can a premutation father have an affected grandson?", "Yes — via his daughters, in whom the premutation can expand to a full mutation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Fragile X Syndrome. Powell-Hamilton NN. Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/chromosome-and-gene-abnormalities/fragile-x-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Fragile X-Associated Tremor/Ataxia Syndrome (FXTAS). Rajput A, Noyes E. Mar 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/fragile-x-associated-tremor-ataxia-syndrome-fxtas" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Genetics. Fragile X syndrome. <a href="https://medlineplus.gov/genetics/condition/fragile-x-syndrome/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no fragile X section.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck fragile X + FXTAS", "<span class='pass'>Read</span>", "Sept 2025, Mar 2026"],
["MedlinePlus Genetics", "<span class='pass'>Read</span>", "Repeat ranges, inheritance"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section"],
["Intermediate allele range, prenatal options, SSRI/risperidone choice", "<span class='warn'>Open</span>", "Not in sources; marked for review"]
])}` }
]
});
})();
