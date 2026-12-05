/* Specific learning disorders (dyslexia, dysgraphia, dyscalculia). NEW disease (batch N-40 part 2, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Overview of learning disorders (Sulkes, Oct 2026: neurodevelopmental; gap between
   potential and performance; problems with reading, maths, spelling, writing, language; worldwide prevalence 5–15%; boys 2–3:1;
   heritability ~60%; prenatal, perinatal and postnatal risks incl. prematurity, lead, undernutrition, deprivation, adverse childhood
   experiences; average intelligence by definition; ADHD often coexists; academic, executive function and behaviour signs; evaluation
   cognitive, speech-language, educational, medical, psychological; DSM-5-TR — ≥ 1 difficulty for ≥ 6 months despite targeted
   intervention, skills substantially below age, impairing school or daily life, not better explained by intellectual disability;
   treatment educational — remedial, compensatory, strategic; inclusive classes; medicines minimally affect achievement, stimulants
   help attention; diets, megavitamins, sensory integration, optometric and auditory training unproven). Merck — Dyslexia (Oct 2026:
   most common learning disorder; phonological processing; heritability 40–70%; early signs — delayed language, letter-name and
   rhyming difficulty; reversals normal before age 8; DSM-5-TR ≥ 6 months inaccurate/slow reading or poor comprehension; check
   vision and hearing; phonics instruction most used and effective; compensatory strategies — audiobooks, computers; optometric,
   perceptual, auditory training and medicines unproven). Galuschka et al., PLoS One 2014 (meta-analysis of RCTs, full text
   PMC3935956: phonics instruction is the only approach with statistically confirmed efficacy on reading and spelling; fluency
   training, phonemic awareness, comprehension training, auditory training, medical treatment, coloured overlays/lenses not
   significant). Bhutan: STG 2024 no section. */
registerPage({
id: "learning-disorders",
title: "Learning Disorders (Dyslexia, Dyscalculia, Dysgraphia)",
subtitle: "A child of normal intelligence who struggles much more than expected with reading, spelling, writing or maths, despite good teaching. About 5–15% of children are affected; dyslexia is the most common. Check vision and hearing, look for ADHD, and get an educational assessment. Systematic phonics teaching works for dyslexia; coloured lenses, eye exercises, special diets and medicines do not",
age: "School-age children (often recognised at 5–8 years); persists into adult life", specs: ["paeds", "psych"],
keywords: ["learning disorder", "learning disability", "specific learning disorder", "dyslexia", "reading difficulty", "dyscalculia", "maths difficulty", "dysgraphia", "writing difficulty", "spelling difficulty", "poor school performance", "slow reader", "letter reversal", "phonics", "school failure"],
related: ["adhd-autism-child", "hearing-loss", "tic-disorders", "stammering", "refractive-error"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A specific learning disorder is a <b>neurodevelopmental</b> difference in how the brain handles written language or numbers. Intelligence is at least average, but one skill lags well behind (Merck).${r(1)}</p>
<div class="glance">
<div><h4>How common</h4><p>5–15% of children worldwide; boys diagnosed 2–3 times more (Merck).</p></div>
<div><h4>Types</h4><p>Dyslexia (reading) — commonest; dysgraphia (writing, spelling); dyscalculia (maths).</p></div>
<div><h4>Diagnosis</h4><p>Difficulty for ≥ 6 months despite targeted help; well below age level; affects school (DSM-5-TR).</p></div>
<div><h4>First checks</h4><p>Vision, hearing, attention (ADHD), mood, home and school situation.</p></div>
<div><h4>What works</h4><p><b>Systematic phonics</b> teaching for dyslexia; school adjustments; audiobooks, computers.</p></div>
<div><h4>What doesn't</h4><p>Coloured lenses, eye exercises, diets, megavitamins, medicines for reading (Galuschka; Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section. Children learn to read in both Dzongkha and English, which can make problems show at different times. Check that the child sees and hears well, sleeps enough and is not anaemic or hungry. Work with the school and the child's teachers on a support plan; specialist educational assessment may only be available in larger centres. A learning disorder is not laziness or low intelligence. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Disorder", "Main difficulty (Merck)"], [
["Dyslexia", "Reading: decoding words, fluency, sometimes comprehension; spelling"],
["Dysgraphia", "Spelling, written expression, handwriting"],
["Dyscalculia", "Number sense, calculation, mathematical reasoning"],
["Language-related (dysnomia)", "Word finding and recall"]])}
<p>Genes play a large part (heritability about 60%; dyslexia 40–70%). Other risks include prematurity, low birth weight, birth asphyxia, severe jaundice, maternal illness or toxic drugs in pregnancy, lead, undernutrition, CNS infection, deprivation and adverse childhood experiences (Merck).${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Dyslexia", [F.s("Left-hemisphere language network differences (inherited)"), F.a, F.e("Weak phonological processing: linking sounds to letters"), F.a, F.e("Slow, inaccurate decoding; poor spelling"), F.a, F.e("Less reading practice → wider gap"), F.a, F.ok("Explicit phonics teaching retrains the network")])}
<p>Brain areas for speech sounds (Broca), language meaning (Wernicke) and their connection are implicated; the brain shows some plasticity with training (Merck).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Galuschka 2014", "This guide"], [
["Effective reading treatment", "Phonics most widely used and effective; multisensory approaches", "Phonics the only approach with confirmed efficacy in RCTs", "Systematic phonics"],
["Coloured overlays, lenses, auditory training", "Unproven, not recommended", "No significant effect", "Do not recommend"],
["Medicines", "Minimal effect on learning; stimulants help attention", "Medical treatment not effective for reading", "Only for coexisting ADHD"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Age", "Possible signs (Merck)"], [
["Preschool", "Late talking, trouble learning letters, colours, numbers, rhymes"],
["Early school", "Slow, effortful reading; guessing words; poor spelling; messy writing or awkward pencil grip; confusing maths symbols"],
["Older child", "Avoids reading, poor comprehension, difficulty organising and finishing work, word problems despite good arithmetic"],
["Behaviour", "Frustration, inattention, restlessness, withdrawal, low self-esteem, acting out"]])}
<p>Letter reversals (b/d, was/saw) are <b>normal before age 8</b> and are not by themselves a sign of dyslexia (Merck).${r(1)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Poor vision or hearing", "Screening tests"],
["ADHD", "Inattention across all subjects and at home; often coexists (Merck)"],
["Intellectual disability", "Global delay across skills"],
["Language disorder, autism", "Speech, understanding or social communication problems"],
["Missed schooling, poor teaching, language of instruction", "Improves quickly with good teaching"],
["Depression, anxiety, abuse, hunger, poor sleep", "Recent decline; emotional signs"],
["Absence epilepsy", "Brief staring spells"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Vision and hearing</b> screening (Merck).${r(1)}</li>
<li>History: pregnancy, birth, development, family history, schooling, emotional health; physical and neurological examination.</li>
<li><b>Assessment team</b>: cognitive (intelligence) testing, educational and reading/maths testing, speech and language assessment, psychological review for ADHD, anxiety, depression (Merck).</li>
<li>Blood tests only if indicated (e.g. haemoglobin if pale, lead if exposed).</li>
</ul>
` },

{ id: "staging", title: "Learning difficulty screen", html: `
<p>Tick what applies; the tool suggests checks and the next step (Merck; Galuschka).</p>
<div class="calc" data-calc="ldscreen"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Education is the treatment (Merck)</h4>
<ul>
<li><b>Dyslexia</b>: explicit, systematic <b>phonics</b> — letter–sound links, blending and segmenting words (Merck; Galuschka).${r(1)}${r(2)}</li>
<li>Component skills: sound positions in words, finding the main idea, answering questions.</li>
<li><b>Compensatory strategies</b>: audiobooks, computers and word processing, recorded notes (Merck).</li>
<li>School adjustments: extra time, oral tests, reduced copying, seating near the teacher; support within an ordinary class where possible.</li>
<li>Maths and writing difficulties: targeted teaching in the weak area.</li>
</ul>
<h4>Health worker's role</h4>
<ul>
<li>Check vision, hearing, sleep, nutrition; treat coexisting <b>ADHD</b> (stimulants can improve attention so the child benefits from teaching) (Merck).</li>
<li>Support self-esteem and mental health; advise parents against unproven remedies.</li>
<li>Physical activity and a good diet support learning; correct specific nutritional deficiencies (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Stimulants (methylphenidate)", "Only for coexisting ADHD — improve attention, not reading itself (Merck)", "See ADHD page"],
["Vitamins, fatty acids, special diets", "Not recommended for learning disorders (Merck)", "No proven benefit"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Premature or low-birth-weight children", "Higher risk — watch school progress (Merck)"],
["Children with family history", "Higher risk — early reading support"],
["Children with ADHD, tics or autism", "Learning disorders common — assess"],
["Bilingual learners", "Assess in both languages where possible"],
["Adolescents and adults", "Disorder is lifelong; compensatory strategies and exam adjustments"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-year-old bright in speech but cannot read class books", "Vision and hearing; school assessment; phonics programme"],
["Parents ask about coloured glasses", "Explain no benefit (Galuschka; Merck)"],
["Child failing all subjects, inattentive at home too", "Assess for ADHD and learning disorder together"],
["Sudden drop in grades at 12", "Look for emotional, social, health causes first"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Low self-esteem, anxiety, depression</li><li>Behaviour problems and school drop-out</li><li>Bullying</li><li>Reduced job opportunities if unsupported</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review progress with parents and teachers each term; adjust support. Many children develop functional reading with early identification and support, although dyslexia is lifelong (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Broca's and Wernicke's areas", src: "images/language-areas.jpg", mod: "Diagram", ctx: "Left side of the brain", loc: "Frontal and temporal lobes", find: "Broca's area (speech production) linked to Wernicke's area (language comprehension) by a fibre bundle (arcuate fasciculus)", interp: "Dyslexia is linked to differences in this left-hemisphere language network (Merck)", by: "OpenStax College", page: "https://commons.wikimedia.org/wiki/File:1605_Brocas_and_Wernickes_Areas-02.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child struggling at school", [F.s("Check vision, hearing, health, sleep, home, schooling"), F.a, F.d("Global delay across all skills?"), F.a, F.b([["Yes", F.e("Assess for intellectual disability or language disorder")], ["No", F.d("Specific skill well below age for ≥ 6 months despite help?")]]), F.a, F.b([["Yes", F.ok("Specific learning disorder: phonics/targeted teaching, school adjustments; treat ADHD if present")], ["No", F.ok("Targeted teaching and review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling the child lazy", "Low self-esteem", "Assess"],
["Forgetting vision and hearing", "Treatable cause missed", "Screen first"],
["Worrying about b/d reversals at 6", "Normal before 8", "Look at overall progress"],
["Recommending coloured lenses or eye exercises", "No benefit", "Phonics"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common specific learning disorder?", "Dyslexia (reading).")}
${qa("Intern/MO", "Two quick checks before referral?", "Vision and hearing.")}
${qa("Intern/MO", "Only reading intervention with proven efficacy in RCTs?", "Systematic phonics instruction.")}
${qa("Specialist", "DSM-5-TR duration criterion?", "Difficulties for at least 6 months despite targeted intervention.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sulkes SB. Overview of learning disorders; Dyslexia. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/learning-and-developmental-disorders/overview-of-learning-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Galuschka K, Ise E, Krick K, Schulte-Körne G. Effectiveness of treatment approaches for children and adolescents with reading disabilities: a meta-analysis of randomized controlled trials. PLoS One 2014;9(2):e89900. <a href="https://doi.org/10.1371/journal.pone.0089900" target="_blank" rel="noopener">doi:10.1371/journal.pone.0089900</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026 (2 chapters)", "<span class='pass'>Read directly</span>", "Learning disorders overview + dyslexia"],
["Galuschka 2014", "<span class='pass'>Read directly</span>", "Full text PMC3935956"],
["Phonics effective; other approaches not", "<span class='pass'>2 sources</span>", "Merck + Galuschka"],
["School adjustments list", "<span class='unv'>Not read</span>", "Common practice"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "ldscreen"]], "qc")}` }
]
});
