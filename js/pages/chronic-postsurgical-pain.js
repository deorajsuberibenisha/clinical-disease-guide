/* Chronic post-surgical pain (CPSP) — NEW (batch N-269, 22 Dec 2026). Related: chronic-pain, neuropathic-pain, acute-postoperative-pain, amputation-prosthetics, complex-regional-pain-syndrome, hernia-adult, breast-cancer-adult, opioid-conversion, perioperative-care, emergency-nerve-blocks. Sources: no search run for this topic this batch — content recalled from ICD-11 chronic postsurgical pain definition (Schug 2019, IASP), Kehlet H, et al. Persistent postsurgical pain (Lancet 2006), Glare P, et al. Transition from acute to chronic pain after surgery (Lancet 2019), Cochrane reviews (regional anaesthesia to prevent CPSP 2018; gabapentinoids — Carley 2021), NICE CG173 neuropathic pain, HerniaSurge guidelines (2018) on chronic postoperative inguinal pain, marked. Calculator: cpspcalc. */
registerPage({
id: "chronic-postsurgical-pain",
title: "Chronic post-surgical pain (CPSP)",
subtitle: "Pain that develops or increases after surgery, lasting at least 3 months (ICD-11 chronic secondary pain), localised to the surgical field or its referred area, after other causes (infection, recurrence of cancer, continuing pathology) are excluded. Common: about 10–50% of patients have some persistent pain, and 2–10% severe pain. Highest after amputation (phantom and stump pain, 30–80%), thoracotomy (30–50%), mastectomy (20–30%), inguinal hernia repair (about 10%), sternotomy, knee replacement (about 20%), and caesarean section. Often neuropathic (nerve injury): burning, shooting, allodynia, numbness. Use the DN4 or LANSS questionnaire. Risk factors: preoperative pain, younger age, female sex, psychological factors (anxiety, catastrophising, depression), severe acute postoperative pain, surgical nerve injury, longer surgery, repeat surgery, radiotherapy or chemotherapy, genetic predisposition. Prevention: Nerve-sparing surgical techniques (e.g. laparoscopic or mesh-fixation choices in hernia repair); Effective multimodal acute analgesia; Regional anaesthesia (paravertebral or epidural for thoracotomy or mastectomy may reduce CPSP); Perioperative ketamine or lidocaine infusion (modest evidence); Treat preoperative pain and anxiety; Identify high-risk patients; early follow-up (transitional pain services); Gabapentinoids are NOT effective for prevention and add harm; Management: Assess: is it neuropathic? Exclude surgical complications (infection, hernia recurrence, mesh problems, loosening, tumour recurrence); screen mood and sleep; Explain; set function-based goals; Neuropathic agents: amitriptyline, duloxetine, gabapentin or pregabalin (NICE CG173); Topical: lidocaine 5% plaster, capsaicin 8% patch; Physiotherapy, graded activity, psychological therapies (CBT, ACT); Interventional options: nerve blocks, pulsed radiofrequency, neuromodulation, surgical neurectomy (selected post-herniorrhaphy inguinodynia), mesh removal; Avoid long-term opioids (limited benefit, harm); Mirror therapy and graded motor imagery for phantom limb pain;",
age: "Adults", specs: ["surg","pall","rehab"],
keywords: ["chronic postsurgical pain","persistent postoperative pain","CPSP risk factors","post mastectomy pain syndrome","post thoracotomy pain","chronic pain after hernia repair inguinodynia","phantom limb pain","chronic pain after knee replacement","neuropathic pain after surgery DN4","transitional pain service","regional anaesthesia prevention chronic pain","gabapentin prevention not effective"],
related: ["chronic-pain","neuropathic-pain","acute-postoperative-pain","amputation-prosthetics","complex-regional-pain-syndrome","hernia-adult","breast-cancer-adult","opioid-conversion","perioperative-care","emergency-nerve-blocks"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain persisting ≥ 3 months after surgery affects many patients (amputation, thoracotomy, mastectomy, hernia, knee replacement); it is often neuropathic — exclude complications, screen with DN4, treat with neuropathic agents, topical lidocaine/capsaicin, physio and psychological therapy; prevent with nerve-sparing surgery, good acute analgesia, regional techniques and early follow-up; avoid long-term opioids.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 3 months.</p></div>
<div><h4>Type</h4><p>Neuropathic.</p></div>
<div><h4>Exclude</h4><p>Complications.</p></div>
<div><h4>Treat</h4><p>Amitriptyline etc.</p></div>
<div><h4>Prevent</h4><p>Regional, acute control.</p></div>
<div><h4>Avoid</h4><p>Long-term opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With growing surgical services in Bhutan (hernia, caesarean, joint replacement, mastectomy), ask about persistent pain at post-operative reviews; amitriptyline and gabapentin are available — combine with physiotherapy and explanation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common, under-recognised outcome of surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Nerve injury, peripheral and central sensitisation, psychosocial modulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Preventive drug strategies (ketamine, lidocaine).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Burning, shooting, numbness, allodynia in scar/nerve territory.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infection, recurrence, mesh complication, implant loosening, CRPS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DN4; imaging/inflammatory markers to exclude complications.</li></ul>
` },

{ id: "staging", title: "CPSP risk and plan tool", html: `
<p>Tick risks and features: the tool estimates risk and suggests management.</p>
<div class="calc" data-calc="cpspcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multimodal, function-focused.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; duloxetine; pregabalin; lidocaine 5% plaster; capsaicin 8% patch; ${dr("ketamine")} (perioperative, prevention).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: anticholinergic burden — start low.</li><li>Post-caesarean: lower risk, but screen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Burning groin pain 6 months after mesh repair", "Exclude recurrence; neuropathic agents; consider blocks/neurectomy"],["Phantom pain after amputation", "Mirror therapy, neuropathic agents"],["Requests escalating opioids", "Taper; non-opioid plan"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, depression, opioid harm.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6–12 weeks post-op for high-risk patients.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain > 3 months after surgery", [F.s("Exclude complications"), F.a, F.d("Neuropathic (DN4 ≥ 4)?"), F.b([["Yes", F.e("Neuropathic agents, topical, physio/psych")], ["No", F.e("Musculoskeletal plan, physio")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking after surgery", "Missed pain", "Routine review"],["Perioperative gabapentin for prevention", "Harm, no benefit", "Avoid"],["Long-term opioids", "Dependence", "Non-opioid strategies"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CPSP duration?", "≥ 3 months.")}
${qa("Intern/MO", "Highest-risk surgery?", "Amputation, thoracotomy, mastectomy.")}
${qa("Specialist", "Neuropathic screen?", "DN4 or LANSS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Schug SA, et al. IASP classification of chronic pain for ICD-11: chronic postsurgical pain (2019) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/30586068/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Glare P, et al. Transition from acute to chronic pain after surgery (Lancet 2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30973363/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE CG173. Neuropathic pain in adults (recalled). <a href="https://www.nice.org.uk/guidance/cg173" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, prevention, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cpspcalc"]], "qc")}
` }
]
});
