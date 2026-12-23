/* Small fibre neuropathy — NEW (batch N-252, 22 Dec 2026). Related: neuropathy-adult, diabetic-neuropathy, neuropathic-pain, nerve-conduction-emg, numbness-paraesthesia, sjogren-syndrome, vitamin-b12-deficiency, erythromelalgia, amyloidosis, fibromyalgia-adult. Sources: no search run for this topic this batch — content recalled from Besta criteria for SFN (Devigili et al., Brain 2008/2019), EFNS/PNS guideline on skin biopsy (2010), NICE CG173 neuropathic pain (2013, updated), and reviews on SFN aetiology and IVIG trials (Geerts 2021), marked. Calculator: sfncalc. */
registerPage({
id: "small-fibre-neuropathy",
title: "Small fibre neuropathy",
subtitle: "Small fibre neuropathy (SFN) affects thinly myelinated Aδ and unmyelinated C fibres. Symptoms: Burning, prickling, electric pain, allodynia, usually length-dependent (feet first) but can be patchy; Autonomic symptoms: dry eyes and mouth, sweating changes, orthostatic intolerance, GI dysmotility, erectile dysfunction; Examination: reduced pinprick and temperature sensation, with preserved strength, reflexes, vibration and proprioception. Nerve conduction studies are NORMAL (they test large fibres only). Diagnosis (Besta criteria): clinical features plus abnormal skin biopsy (reduced intraepidermal nerve fibre density) and/or quantitative sensory testing (QST). Autonomic tests (QSART, sudomotor) support. Causes (found in about 50%): Diabetes and prediabetes (commonest); B12 deficiency, alcohol, hypothyroidism; Coeliac disease, Sjögren syndrome, sarcoidosis, SLE, vasculitis; HIV, hepatitis C, leprosy (endemic regions); Amyloidosis (hereditary ATTR, AL); Fabry disease (young, angiokeratomas, kidney and heart involvement); Chemotherapy, metronidazole, vitamin B6 excess; Genetic sodium channelopathies (SCN9A, erythromelalgia); Investigations: HbA1c and OGTT, B12, TFT, ANA, Ro/La, ACE, SPEP and free light chains, coeliac serology, HIV, HCV, lipids, urine ACR; genetic tests or alpha-galactosidase if indicated. Management: Treat the cause; Neuropathic pain agents (NICE CG173): amitriptyline, duloxetine, gabapentin or pregabalin; topical capsaicin 8% or lidocaine plasters for focal pain. Avoid long-term opioids; Manage autonomic symptoms; IVIG in immune-mediated SFN remains of uncertain benefit (trials negative);",
age: "Adults", specs: ["neuro","medicine"],
keywords: ["small fibre neuropathy","burning feet","normal nerve conduction neuropathic pain","skin biopsy intraepidermal nerve fibre density","Besta criteria","quantitative sensory testing","autonomic symptoms neuropathy","prediabetes neuropathy","Sjogren neuropathy","Fabry disease","sodium channel SCN9A","duloxetine pregabalin neuropathic pain"],
related: ["neuropathy-adult","diabetic-neuropathy","neuropathic-pain","nerve-conduction-emg","numbness-paraesthesia","sjogren-syndrome","vitamin-b12-deficiency","erythromelalgia","amyloidosis","fibromyalgia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Burning feet or patchy neuropathic pain with autonomic symptoms, reduced pinprick/temperature but normal reflexes, strength and vibration — and NORMAL nerve conduction — suggests small fibre neuropathy; confirm with skin biopsy; screen for diabetes/prediabetes, B12, thyroid, coeliac, Sjögren, HIV/HCV, amyloid, Fabry; treat the cause and pain (amitriptyline, duloxetine, gabapentinoids).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burning feet</h4><p>Think SFN.</p></div>
<div><h4>NCS</h4><p>Normal.</p></div>
<div><h4>Confirm</h4><p>Skin biopsy.</p></div>
<div><h4>Commonest</h4><p>(Pre)diabetes.</p></div>
<div><h4>Young + kidney</h4><p>Fabry?</p></div>
<div><h4>Pain</h4><p>Duloxetine etc.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Skin biopsy for nerve fibre density is not available in Bhutan — diagnosis is clinical with a negative NCS; screen for diabetes, B12 deficiency and leprosy (check for thickened nerves and skin patches) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common cause of "unexplained" neuropathic pain ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Degeneration of small sensory and autonomic fibres.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IVIG for immune SFN.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Burning pain, allodynia, autonomic symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Large-fibre neuropathy, fibromyalgia, erythromelalgia, radiculopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NCS (normal), skin biopsy, QST, autonomic tests.</li><li>Cause screen.</li></ul>
` },

{ id: "staging", title: "SFN tool", html: `
<p>Tick features: the tool assesses likelihood and suggests tests.</p>
<div class="calc" data-calc="sfncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause and pain.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; duloxetine; ${dr("gabapentin")}; pregabalin; capsaicin 8% patch.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young adults: Fabry, sodium channelopathy.</li><li>Older: amyloid.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Burning feet, normal NCS, HbA1c 44", "Prediabetes SFN — lifestyle, pain agents"],["Dry eyes/mouth, patchy pain", "Sjögren — Ro/La"],["Young man, pain crises, proteinuria", "Fabry — alpha-galactosidase"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, sleep disturbance, falls (orthostasis).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pain and function review; cause monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Burning neuropathic pain", [F.s("NCS"), F.a, F.d("Normal NCS + small-fibre signs?"), F.b([["Yes", F.e("SFN: skin biopsy, cause screen")], ["No", F.e("Large-fibre neuropathy pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal NCS = no neuropathy", "Missed SFN", "Examine small fibres"],["No cause screen", "Missed treatable cause", "Screen"],["Long-term opioids", "Harm", "Neuropathic agents"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "NCS in SFN?", "Normal.")}
${qa("Intern/MO", "Diagnostic test?", "Skin biopsy (IENFD).")}
${qa("Specialist", "Commonest cause?", "Diabetes/prediabetes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Devigili G, et al. Diagnostic criteria for SFN (Brain) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/31633380/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NICE CG173. Neuropathic pain in adults (recalled). <a href="https://www.nice.org.uk/guidance/cg173" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Geerts M, et al. IVIG in SFN — RCT (2021) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/33744957/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, causes, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "sfncalc"]], "qc")}
` }
]
});
