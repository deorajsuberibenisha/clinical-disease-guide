/* Tuberculous pericarditis — NEW (batch N-230, 22 Dec 2026). Related: pericarditis-adult, cardiac-tamponade, constrictive-pericarditis, tb-adult, hiv-tb-coinfection, tb-pleural-effusion, hf-adult, pocus-basics, drug-resistant-tb, tb-child. Sources (search summaries): Mayosi BM, et al. Prednisolone and Mycobacterium indicus pranii in tuberculous pericarditis (IMPI; NEJM 2014; PubMed 25178809): 1400 adults, 2×2 factorial; prednisolone reduced constrictive pericarditis (4.4% vs 7.8%; HR 0.56); no significant effect on composite of death, tamponade requiring pericardiocentesis or constriction; ICMR pericardial TB STW 2022 (prednisolone 60 mg/day 4 weeks then 30, 15, 5 mg/day); SA Heart Journal review; PMC6467019. HIV cancer signal, mortality range, stages, Tygerberg score, ADA, pericardiectomy recalled, marked. Calculator: tbpercalc. */
registerPage({
id: "tb-pericarditis",
title: "Tuberculous pericarditis",
subtitle: "Tuberculous pericarditis is the commonest cause of pericardial effusion in TB-endemic regions, especially with HIV. Mortality is 17–40%, and constrictive pericarditis develops in a substantial minority. Stages: dry (fibrinous), effusive, absorptive, constrictive. Presentation: Subacute fever, night sweats, weight loss, breathlessness, chest pain; Raised JVP, muffled heart sounds, pericardial rub, hepatomegaly, ascites, pulsus paradoxus (tamponade); Later, constriction (Kussmaul sign, pericardial knock); Investigations: ECG: low voltage, diffuse ST changes, electrical alternans; CXR: enlarged globular heart; Echocardiography: effusion with fibrin strands, tamponade physiology, thickening; Pericardiocentesis (also therapeutic): exudate, lymphocytic, high ADA (≥ 40 U/L supportive), unstimulated interferon-gamma, Xpert, culture; Sputum or other-site sampling; HIV test; Scoring for endemic settings: Tygerberg score (fever, night sweats, weight loss, globulin over 40 g/L, WBC under 10 × 10⁹/L; ≥ 6 suggests TB). Treatment: standard 6-month regimen (2HRZE/4HR). Adjunctive prednisolone: the IMPI trial (1400 adults) found no effect on the composite of death, tamponade or constriction, but halved constriction (4.4% vs 7.8%). It increased HIV-associated cancers, so avoid in HIV. Consider in HIV-negative patients with large effusions or high risk of constriction (e.g. ICMR taper from 60 mg/day). Urgent pericardiocentesis for tamponade. Pericardiectomy for constriction that persists after 6–8 weeks of treatment or is calcific.",
age: "Adults and children", specs: ["cardio","id"],
keywords: ["tuberculous pericarditis","TB pericardial effusion","IMPI trial prednisolone","constrictive pericarditis TB","pericardiocentesis","pericardial ADA","Tygerberg score","cardiac tamponade TB","pericardiectomy","HIV pericarditis","electrical alternans","extrapulmonary TB heart"],
related: ["pericarditis-adult","cardiac-tamponade","constrictive-pericarditis","tb-adult","hiv-tb-coinfection","tb-pleural-effusion","hf-adult","pocus-basics","drug-resistant-tb","tb-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest cause of large effusion in TB-endemic and HIV settings; echo + pericardiocentesis (ADA, Xpert, culture); 6 months anti-TB treatment; prednisolone reduces constriction (IMPI) but avoid in HIV; drain tamponade; pericardiectomy for persistent constriction.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Echo</h4><p>Effusion, strands.</p></div>
<div><h4>Fluid</h4><p>ADA, Xpert.</p></div>
<div><h4>Treat</h4><p>6 months.</p></div>
<div><h4>Steroid</h4><p>↓ constriction.</p></div>
<div><h4>HIV</h4><p>Avoid steroid.</p></div>
<div><h4>Tamponade</h4><p>Drain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Echocardiography and pericardiocentesis are available at JDWNRH and regional referral hospitals; start anti-TB treatment through the NTCP and refer constriction for cardiothoracic evaluation (often abroad) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Deadly but treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Retrograde lymphatic spread from mediastinal nodes; granulomatous inflammation, fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid use (IMPI vs older trials).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, breathlessness, raised JVP, tamponade, constriction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral/idiopathic, malignant, uraemic, purulent, heart failure.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, ECG, CXR.</li><li>Pericardial fluid ADA, IFN-γ, Xpert, culture; HIV.</li></ul>
` },

{ id: "staging", title: "TB pericarditis tool", html: `
<p>Tick Tygerberg features: the tool scores TB likelihood and treatment plan.</p>
<div class="calc" data-calc="tbpercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anti-TB therapy.${r(3)}</li><li>Steroid decision by HIV status.${r(1)}</li><li>Drain tamponade; pericardiectomy if constriction.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("prednisolone")}; ${dr("furosemide")} for congestion.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: higher mortality, myopericarditis; ART timing standard.</li><li>Children: similar approach.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypotension, pulsus paradoxus", "Urgent pericardiocentesis"],["Constriction at 8 weeks", "Pericardiectomy referral"],["HIV-positive, large effusion", "Anti-TB + ART; no steroid"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tamponade, constriction, myocarditis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo during and after treatment for constriction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Large pericardial effusion", [F.s("Echo; tamponade?"), F.a, F.s("Pericardiocentesis: ADA, Xpert"), F.a, F.d("TB likely?"), F.b([["Yes", F.e("Anti-TB ± prednisolone (HIV−)")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids in HIV", "Cancer risk", "Avoid"],["No fluid sampling", "Missed diagnosis", "Pericardiocentesis"],["Missing constriction", "Heart failure", "Follow-up echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Electrical alternans means?", "Large effusion/tamponade.")}
${qa("Intern/MO", "IMPI finding?", "Prednisolone reduced constriction, not mortality.")}
${qa("Specialist", "Tygerberg score threshold?", "≥ 6 suggests TB.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mayosi BM, et al. IMPI trial (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25178809/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ICMR. Pericardial TB standard treatment workflow (via search summary). <a href="https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964689_4_pericardial_tb_15032022.pdf" target="_blank" rel="noopener">ICMR</a></li>
<li id="ref-3">SA Heart Journal. Tuberculous pericarditis review (via search summary). <a href="https://www.journals.ac.za/SAHJ/article/view/1672/791" target="_blank" rel="noopener">SAHJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IMPI results, ICMR steroid taper", "<span class='warn'>Search summary</span>", "NEJM/ICMR"],["Stages, Tygerberg, HIV cancer, pericardiectomy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tbpercalc"]], "qc")}
` }
]
});
