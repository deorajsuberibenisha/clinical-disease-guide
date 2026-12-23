/* Perinatal anxiety, tokophobia and birth trauma — NEW (batch N-280, 22 Dec 2026). Related: ppd-preg, anxiety-adult, ocd-adult, ptsd-adult, health-anxiety, postpartum-psychosis, stillbirth, caesarean-section, antenatal-care, insomnia-adult. Sources: no search run for this topic this batch — content recalled from NICE CG192 Antenatal and postnatal mental health (2014, updated 2020), NICE NG192 Caesarean birth (maternal request with anxiety), Fawcett EJ, et al. prevalence of perinatal anxiety meta-analysis (2019), Yildiz PD, et al. birth-related PTSD meta-analysis (2017), marked. Calculator: pnanxcalc. */
registerPage({
id: "perinatal-anxiety",
title: "Perinatal anxiety, tokophobia and birth trauma",
subtitle: "Anxiety disorders are as common as depression in pregnancy and the first year after birth (about 15–20%). They include generalised anxiety, panic disorder, perinatal obsessive–compulsive disorder (intrusive, unwanted thoughts of harm coming to the baby, with avoidance or checking; ego-dystonic and NOT associated with intent), health anxiety, tokophobia (severe fear of childbirth; primary, or secondary after a traumatic birth), and birth-related post-traumatic stress disorder (about 4% after birth, higher after emergency birth or stillbirth). Screening (NICE CG192, recalled): at booking and postnatally, ask the GAD-2 questions (feeling nervous, anxious or on edge; not being able to stop or control worrying). If positive (score 3 or more), use GAD-7 or refer. Ask about fear of childbirth and previous traumatic births. Management: Psychoeducation and normalisation. For perinatal OCD, explain that intrusive thoughts are common and do not mean she will act on them (distinguish from psychosis, where thoughts are not experienced as alien). Avoid unnecessary safeguarding referrals based on OCD thoughts alone; Psychological therapy first line: guided self-help, CBT (including exposure and response prevention for OCD), trauma-focused CBT or EMDR for PTSD; fast-track access in pregnancy; Medication for moderate–severe or persistent symptoms: SSRIs (sertraline commonly preferred in pregnancy and breastfeeding), weighing risks and benefits. Avoid routine benzodiazepines; Tokophobia: specialist midwife or obstetrician and perinatal mental health support, birth planning with choice (including planned caesarean if requested after discussion; NICE supports offering it if a vaginal birth is still not acceptable); Birth trauma: offer the chance to discuss birth events (debrief is not a treatment for PTSD); screen for PTSD at 1 month or more; trauma-focused therapy; Untreated anxiety links to preterm birth, low birthweight, postnatal depression and bonding difficulties;",
age: "Pregnant and postpartum women (and partners)", specs: ["psych","obg"],
keywords: ["perinatal anxiety","antenatal anxiety","postnatal anxiety","tokophobia fear of childbirth","birth trauma PTSD","perinatal OCD intrusive thoughts harm baby","GAD-2 GAD-7 pregnancy","NICE CG192 antenatal postnatal mental health","sertraline pregnancy breastfeeding","maternal request caesarean","EMDR trauma focused CBT birth","exposure response prevention postpartum"],
related: ["ppd-preg","anxiety-adult","ocd-adult","ptsd-adult","health-anxiety","postpartum-psychosis","stillbirth","caesarean-section","antenatal-care","insomnia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Perinatal anxiety (GAD, panic, OCD with intrusive harm thoughts, tokophobia, birth-related PTSD) affects about 1 in 5 women — screen with GAD-2/GAD-7 and ask about fear of birth and previous trauma, reassure that OCD intrusive thoughts are not intent, offer fast-track CBT/ERP or trauma-focused therapy, use an SSRI (often sertraline) for moderate–severe symptoms, and support birth choice including planned caesarean for severe tokophobia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>~15–20%.</p></div>
<div><h4>Screen</h4><p>GAD-2/7.</p></div>
<div><h4>OCD</h4><p>Thoughts ≠ intent.</p></div>
<div><h4>First</h4><p>CBT.</p></div>
<div><h4>Drug</h4><p>Sertraline.</p></div>
<div><h4>Tokophobia</h4><p>Birth choice.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about worry, fear of childbirth and previous difficult births at ANC and PNC contacts; counsellors at district hospitals and the psychiatry department at JDWNRH can support women — involve family where she wishes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised perinatal mental disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Previous anxiety, trauma, hormonal change, sleep deprivation, stressors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benzodiazepine use; caesarean on request.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Worry, panic, avoidance, checking, intrusive thoughts, flashbacks.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thyroid disease, anaemia, depression, psychosis, substance withdrawal.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>GAD-7, EPDS (anxiety subscale), TFT, FBC.</li></ul>
` },

{ id: "staging", title: "Perinatal anxiety screen", html: `
<p>Enter GAD-7 and features: the tool suggests care level.</p>
<div class="calc" data-calc="pnanxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepped care: self-help → CBT → SSRI.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")} or sertraline (SSRI); avoid routine benzodiazepines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After stillbirth: high PTSD risk.</li><li>Partners: also affected.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Distressing thoughts of dropping baby, avoids bathing", "Perinatal OCD — CBT/ERP, reassure"],["Primigravida terrified of birth, requests CS", "Perinatal mental health support; offer CS if still wanted"],["Flashbacks after emergency CS", "Screen PTSD, trauma-focused therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, bonding difficulty, preterm birth, avoidance of care.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review in pregnancy and first year.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("GAD-2 positive", [F.s("GAD-7 + clinical assessment"), F.a, F.d("Moderate–severe?"), F.b([["Yes", F.e("CBT/trauma therapy ± SSRI; perinatal MH team")], ["No", F.e("Guided self-help, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating OCD thoughts as risk", "Harmful referrals", "Recognise OCD"],["Only screening depression", "Missed anxiety", "Ask GAD-2"],["Calling debrief a treatment", "Untreated PTSD", "Trauma-focused therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tokophobia?", "Severe fear of childbirth.")}
${qa("Intern/MO", "Screening questions?", "GAD-2.")}
${qa("Specialist", "Perinatal OCD vs psychosis?", "OCD thoughts are ego-dystonic, no intent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG192. Antenatal and postnatal mental health (recalled, not searched). <a href="https://www.nice.org.uk/guidance/cg192" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Fawcett EJ, et al. Prevalence of anxiety disorders in the perinatal period (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31347796/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE NG192. Caesarean birth (recalled). <a href="https://www.nice.org.uk/guidance/ng192" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, screening, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pnanxcalc"]], "qc")}
` }
]
});
