/* Fever of unknown origin (FUO / PUO) — NEW (batch N-225, 22 Dec 2026). Related: fever-approach, afi-adult, tb-adult, endocarditis-adult, adult-onset-still-disease, giant-cell-arteritis, liverabscess-adult, leukaemia-lymphoma, brucellosis, fever-returned-traveller. Sources (search summaries): Mulders-Manders et al. Fever of unknown origin (Clin Med 2015; PMC4953114); FDG PET/CT in FUO (PMC11087293); Bleeker-Rovers/Wright et al. OFID 2020 ofaa132 (PMC7237822); Nuclear medicine imaging in FUO (CID 2024; PMC11093677); PMC3065735; Japanese Journal of Radiology 2022; AMBOSS FUO: classic definition &gt; 38.3 °C several occasions, &gt; 3 weeks, undiagnosed after 3 outpatient visits/3 hospital days/1 week invasive ambulatory testing (Durack &amp; Street 1991 revision of Petersdorf 1961 one week inpatient); nosocomial, neutropenic, HIV-associated categories separate; three main categories infection, malignancy, non-infectious inflammatory; FDG-PET/CT first-choice imaging when standard work-up fails, helpful in ~54%; meta-analysis 69% abnormal, 9% false positives; SNMMI supports PET/CT in adults and children; 10–50% undiagnosed. South Asian cause spectrum, specific tests, empirical therapy cautions recalled, marked. Calculator: fuocalc. */
registerPage({
id: "fever-unknown-origin",
title: "Fever of unknown origin (FUO / PUO)",
subtitle: "Classic FUO (Petersdorf–Beeson 1961, revised by Durack–Street 1991) is a temperature above 38.3 °C on several occasions for more than 3 weeks, with no diagnosis after 3 outpatient visits, 3 days in hospital, or 1 week of intelligent outpatient investigation. Separate categories cover nosocomial, neutropenic and HIV-associated FUO. Causes fall into three main groups, plus a miscellaneous group: Infection: in South Asia, TB (extrapulmonary or miliary) is the commonest; also abscesses (liver, intra-abdominal, dental), infective endocarditis (culture-negative), enteric fever, brucellosis, scrub typhus and rickettsiae, malaria, visceral leishmaniasis, HIV, CMV/EBV, osteomyelitis, and prostatitis; Malignancy: lymphoma, leukaemia, renal cell carcinoma, HCC, metastases; Non-infectious inflammatory disease: adult-onset Still's disease, giant cell arteritis or PMR (older people), SLE, vasculitis, sarcoidosis, IBD; Miscellaneous: drug fever, thyroiditis, pulmonary embolism, factitious fever, periodic fever syndromes, haematoma; In 10–50% no cause is found, and the prognosis of undiagnosed FUO is generally good. Approach: Confirm the fever with documented readings, and stop non-essential drugs; Detailed history: travel, animals, TB contacts, sexual history, drugs, dental problems, family history; Repeated examination: temporal arteries, lymph nodes, murmurs, spleen, skin, eyes, joints, prostate; First-line tests: FBC with film (malaria), ESR/CRP, LFT, LDH, CK, ferritin, urine microscopy and culture, at least 3 blood cultures before antibiotics, HIV, TB tests, serology guided by exposure (brucella, scrub typhus, typhoid), ANA/RF, CXR, abdominal ultrasound; Second line: CT chest, abdomen and pelvis, echocardiography; When the work-up is unrevealing, ¹⁸F-FDG PET/CT is the preferred next imaging, helpful in about 50%. Then targeted biopsy (lymph node, liver, bone marrow, temporal artery); Avoid empirical antibiotics or steroids in stable patients because they mask the diagnosis. Exceptions: suspected GCA with visual risk; the unstable, neutropenic or immunocompromised patient; and empirical anti-TB therapy in endemic settings when TB is strongly suspected;",
age: "Adults (children noted)", specs: ["medicine","id"],
keywords: ["fever of unknown origin","FUO","PUO","pyrexia of unknown origin","prolonged fever","Durack Street","PET-CT fever","extrapulmonary tuberculosis fever","adult-onset Still disease","lymphoma fever","drug fever","culture-negative endocarditis"],
related: ["fever-approach","afi-adult","tb-adult","endocarditis-adult","adult-onset-still-disease","giant-cell-arteritis","liverabscess-adult","leukaemia-lymphoma","brucellosis","fever-returned-traveller"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever &gt; 38.3 °C for &gt; 3 weeks undiagnosed after basic evaluation: think infection (TB first in South Asia), malignancy, inflammatory disease; repeat history and examination; FDG PET/CT and targeted biopsy when first-line tests fail; avoid blind antibiotics or steroids.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 38.3 °C, &gt; 3 weeks.</p></div>
<div><h4>Infection</h4><p>TB, abscess, IE.</p></div>
<div><h4>Tumour</h4><p>Lymphoma.</p></div>
<div><h4>Inflammatory</h4><p>Still's, GCA.</p></div>
<div><h4>Image</h4><p>PET/CT.</p></div>
<div><h4>Avoid</h4><p>Blind treatment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, prolonged fever is most often extrapulmonary TB, scrub typhus, enteric fever, brucellosis or lymphoma; PET/CT is not available locally — rely on careful re-examination, ultrasound, CT and biopsy at JDWNRH, and refer abroad selectively ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>FUO demands a systematic, patient approach ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pyrogenic cytokines (IL-1, IL-6, TNF) reset the hypothalamic set-point.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition of minimum work-up; place of PET/CT.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Prolonged fever ± weight loss, sweats, localising clues.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Factitious fever, exaggerated normal temperature, drug fever.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>First-line bloods, cultures, CXR, ultrasound.</li><li>CT, echo, PET/CT, biopsy.</li></ul>
` },

{ id: "staging", title: "FUO tool", html: `
<p>Enter findings: the tool suggests a work-up sequence.</p>
<div class="calc" data-calc="fuocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Systematic re-evaluation.${r(1)}</li><li>Treat the cause.</li><li>Empirical therapy only for defined indications.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop suspected culprits; empirical ${dr("isoniazid")}/${dr("rifampicin")} regimens only when TB strongly suspected; ${dr("prednisolone")} for confirmed or high-risk GCA; ${dr("doxycycline")} for scrub typhus/brucellosis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people: GCA, malignancy, TB.</li><li>Children: infections, Kawasaki, JIA, leukaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ferritin very high, rash, arthritis", "Adult-onset Still's — exclude infection/lymphoma"],["Older patient, headache, high ESR", "GCA — steroids, temporal artery biopsy"],["Nothing found, patient well", "Observe; good prognosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delayed diagnosis of TB, endocarditis or lymphoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review regularly; reinvestigate if new signs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever &gt; 3 weeks", [F.s("Confirm fever, stop drugs, history/exam"), F.a, F.d("First-line tests diagnostic?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("CT/echo → PET/CT → biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Empirical antibiotics", "Masks diagnosis", "Culture first"],["Single examination", "Missed new signs", "Re-examine"],["Forgetting drug fever", "Unneeded tests", "Stop drugs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic FUO definition?", "&gt; 38.3 °C, &gt; 3 weeks, undiagnosed after basic work-up.")}
${qa("Intern/MO", "Commonest cause in South Asia?", "Tuberculosis.")}
${qa("Specialist", "Best imaging after unrevealing work-up?", "FDG PET/CT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mulders-Manders C, et al. Fever of unknown origin (Clin Med 2015) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4953114" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Nuclear medicine imaging in FUO (CID 2024) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11093677" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">FUO review (OFID 2020) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/7237822" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, categories, PET/CT yield, undiagnosed proportion", "<span class='warn'>Search summary</span>", "Reviews"],["South Asian spectrum, test lists, empirical therapy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fuocalc"]], "qc")}
` }
]
});
