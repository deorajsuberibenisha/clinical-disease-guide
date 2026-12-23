/* Trichotillomania and excoriation (skin-picking) disorder — NEW (batch N-274, 22 Dec 2026). Related: ocd-adult, hair-loss, nail-biting-habits, body-dysmorphic-disorder, anxiety-adult, depression-adult, tic-disorders, autism-spectrum-disorder, learning-disorders, prader-willi-syndrome. Sources: no search run for this topic this batch — content recalled from DSM-5-TR/ICD-11 obsessive–compulsive and related disorders, Grant JE, et al. N-acetylcysteine RCT in trichotillomania (Arch Gen Psychiatry 2009), Woods DW and Twohig MP. habit reversal/ACT-enhanced behaviour therapy, TLC Foundation for BFRBs expert consensus treatment guidelines (2016), Rakowska A. trichoscopy of trichotillomania (2014), marked. Calculator: bfrbcalc. */
registerPage({
id: "trichotillomania-excoriation",
title: "Trichotillomania and excoriation (skin-picking) disorder",
subtitle: "Body-focused repetitive behaviours (BFRBs), classified with obsessive–compulsive and related disorders (DSM-5, ICD-11). Trichotillomania (hair-pulling disorder): recurrent pulling out of hair (scalp, eyebrows, eyelashes, pubic hair) causing hair loss, with repeated attempts to stop; Excoriation (skin-picking) disorder: recurrent picking causing skin lesions (face, arms, hands, cuticles), with attempts to stop; Each affects about 1–2% of people (more often female); onset usually in adolescence. Pulling or picking may be \"focused\" (in response to urges, tension or emotions, followed by relief or pleasure) or \"automatic\" (unaware, during reading, screens, driving). Shame and concealment are common (hats, make-up, long sleeves), and many never seek help. Complications: alopecia (irregular patches with broken hairs of different lengths), trichophagia (eating hair) and trichobezoar (Rapunzel syndrome: abdominal pain, obstruction); skin infections, scarring; depression, social avoidance. Differential: alopecia areata (smooth patches, exclamation-mark hairs), tinea capitis, traction alopecia; for picking: dermatological itch (eczema, scabies), acne, formication from stimulants (methamphetamine, cocaine), OCD, body dysmorphic disorder (picking to fix perceived flaws), autism or intellectual disability, Prader–Willi syndrome. Trichoscopy helps: broken hairs at varying lengths, \"flame hairs\", \"V-sign\". Biopsy is rarely needed. Management: Non-judgemental explanation; it is common and treatable, not a \"bad habit\"; Habit reversal training (HRT) is first-line: awareness training (self-monitoring of triggers), a competing response (e.g. clenching fists for 1 minute), stimulus control (gloves, plasters, fidget toys, keeping hands busy, covering mirrors), and social support. Comprehensive behavioural model (ComB); acceptance and commitment therapy-enhanced behavioural therapy; Children under 5: often self-limiting; parental strategies; Medication (limited evidence): N-acetylcysteine (1200–2400 mg/day; positive trials in adults); SSRIs for comorbid depression or anxiety (evidence for the BFRB itself is mixed); olanzapine or clomipramine by specialists; Treat skin infection and scarring; screen for trichobezoar if hair-eating with GI symptoms;",
age: "Adolescents and adults (also young children)", specs: ["psych","derm","paeds"],
keywords: ["trichotillomania","hair pulling disorder","excoriation disorder","skin picking disorder","body focused repetitive behaviours BFRB","habit reversal training","N-acetylcysteine trichotillomania","trichobezoar Rapunzel syndrome","trichoscopy flame hairs","obsessive compulsive related disorders","alopecia areata differential","dermatillomania"],
related: ["ocd-adult","hair-loss","nail-biting-habits","body-dysmorphic-disorder","anxiety-adult","depression-adult","tic-disorders","autism-spectrum-disorder","learning-disorders","prader-willi-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent hair-pulling or skin-picking with failed attempts to stop = body-focused repetitive behaviour disorder (OCD-related); identify focused vs automatic patterns, exclude dermatological causes (alopecia areata, tinea, itch) and stimulant use, offer habit reversal training (awareness, competing response, stimulus control), consider N-acetylcysteine, treat comorbidity and watch for trichobezoar.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Type</h4><p>BFRB / OCD-related.</p></div>
<div><h4>Pattern</h4><p>Focused/automatic.</p></div>
<div><h4>First</h4><p>Habit reversal.</p></div>
<div><h4>Drug</h4><p>NAC.</p></div>
<div><h4>Risk</h4><p>Trichobezoar.</p></div>
<div><h4>Tone</h4><p>Non-judgemental.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with patchy hair loss are often treated for fungal infection — look for broken hairs of different lengths and ask gently about pulling; school counsellors and psychiatry services can deliver habit reversal techniques ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, hidden, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reward/habit circuitry; emotion regulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medication efficacy; classification.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Alopecia patches, excoriations, concealment, distress.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alopecia areata, tinea, eczema/scabies, stimulant formication, BDD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Trichoscopy; skin scraping if tinea suspected; abdominal imaging if bezoar suspected.</li></ul>
` },

{ id: "staging", title: "BFRB helper", html: `
<p>Tick features: the tool suggests treatment steps.</p>
<div class="calc" data-calc="bfrbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>HRT, NAC, comorbidity care.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("acetylcysteine")} (oral NAC 1200–2400 mg/day); ${dr("fluoxetine")} for comorbidity; ${dr("mupirocin")} for infected lesions.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: often transient; parent-led.</li><li>Autism/ID: behavioural approaches.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen with patchy scalp hair loss, broken hairs", "Trichotillomania — HRT"],["Hair-eating + abdominal pain, palpable mass", "Trichobezoar — imaging, surgery"],["Facial picking to fix 'flaws'", "Consider BDD"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Alopecia, scarring, infection, bezoar, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor progress; relapse common.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hair loss / skin lesions from pulling or picking", [F.s("Exclude dermatological/drug causes"), F.a, F.d("BFRB confirmed?"), F.b([["Yes", F.e("Habit reversal ± NAC")], ["No", F.e("Treat underlying cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Telling patient to 'just stop'", "Shame", "HRT"],["Antifungals for pulling alopecia", "Ineffective", "Trichoscopy"],["Missing stimulant use", "Wrong diagnosis", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classification?", "Obsessive–compulsive and related disorders.")}
${qa("Intern/MO", "First-line therapy?", "Habit reversal training.")}
${qa("Specialist", "Supplement with RCT evidence?", "N-acetylcysteine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Grant JE, et al. N-acetylcysteine for trichotillomania RCT (2009) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/19581567/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">TLC Foundation. Expert consensus treatment guidelines for BFRBs (2016) (recalled). <a href="https://www.bfrb.org/" target="_blank" rel="noopener">TLC</a></li>
<li id="ref-3">Rakowska A, et al. Trichoscopy of trichotillomania (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=rakowska+trichotillomania+trichoscopy" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, HRT, NAC", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "bfrbcalc"]], "qc")}
` }
]
});
