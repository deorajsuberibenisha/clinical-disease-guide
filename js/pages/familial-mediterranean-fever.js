/* Familial Mediterranean fever — NEW (batch N-379, 22 Dec 2026). Related: periodic-fever-child, amyloidosis, fever-unknown-origin, pericarditis-adult, acute-abdomen-child, nephrotic-child, behcet-disease, adult-onset-still-disease, vexas-syndrome, schnitzler-syndrome. Sources (search summaries): EULAR recommendations for the management of FMF 2016 (Ann Rheum Dis 75:644; PubMed 26802180 — colchicine, resistance definition, SAA, amyloidosis); EULAR/PReS 2024 update (Ann Rheum Dis 2025 — 12 recommendations, biologics, pregnancy); canakinumab CLUSTER data. Genetics, attack features, criteria, colchicine doses by age, monitoring recalled, marked. Calculator: fmfcalc. */
registerPage({
id: "familial-mediterranean-fever",
title: "Familial Mediterranean fever",
subtitle: "EULAR 2016 and EULAR/PReS 2024 update (via search summary): colchicine is first-line lifelong treatment; colchicine resistance = ≥ 1 attack per month despite maximally tolerated dose for ≥ 6 months in adherent patients; anti-IL-1 (canakinumab, anakinra) effective in resistant/intolerant patients; AA amyloidosis is prevented by keeping serum amyloid A normal between attacks; patients with amyloidosis need maximal colchicine plus biologics as required. Recalled: autosomal recessive MEFV mutations; Mediterranean, Middle Eastern (Turkish, Armenian, Arab, Jewish) ancestry; onset usually before 20; attacks 12–72 h of fever with peritonitis (abdominal pain mimicking surgical abdomen), pleuritis, arthritis (large joint monoarthritis), erysipelas-like erythema of the lower leg; CRP/SAA high in attacks; Tel-Hashomer/Livneh criteria; genetic testing; colchicine dose — children < 5 y ≤ 0.5 mg/day, 5–10 y 0.5–1 mg, > 10 y and adults 1–2 mg/day (max 3 mg adults); side effects diarrhoea, monitor CBC/LFT/renal, reduce in CKD; continue in pregnancy; check urine protein for amyloidosis every 6 months;",
age: "Children and young adults", specs: ["rheum","paeds","medicine"],
keywords: ["familial Mediterranean fever","FMF","periodic fever","MEFV","recurrent fever abdominal pain","colchicine periodic fever","autoinflammatory disease","AA amyloidosis","serositis recurrent","erysipelas-like erythema"],
related: ["periodic-fever-child","amyloidosis","fever-unknown-origin","pericarditis-adult","acute-abdomen-child","nephrotic-child","behcet-disease","adult-onset-still-disease","vexas-syndrome","schnitzler-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Repeated 1–3-day attacks of fever with severe abdominal pain (that can look like appendicitis), chest pain, a swollen joint or a red patch on the shin, starting in childhood, especially with family history, suggest familial Mediterranean fever; the key treatment is daily colchicine for life, which prevents attacks and the dangerous kidney complication AA amyloidosis, with anti-IL-1 drugs for those who still have attacks.${r(1,2)}</p>
<div class="glance">
<div><h4>Attacks</h4><p>Fever 12–72 h.</p></div>
<div><h4>Plus</h4><p>Peritonitis, pleuritis.</p></div>
<div><h4>Gene</h4><p>MEFV, recessive.</p></div>
<div><h4>Treat</h4><p>Colchicine daily.</p></div>
<div><h4>Resistant</h4><p>Anti-IL-1.</p></div>
<div><h4>Watch</h4><p>Proteinuria.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, FMF is rare given ancestry, so other causes of periodic fever (PFAPA, recurrent infection, malaria, TB) are far more likely; consider it in children of relevant ancestry or with a typical pattern and refer to paediatrics/rheumatology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest monogenic autoinflammatory disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pyrin mutations activate the inflammasome, releasing IL-1β; repeated inflammation raises SAA, deposited as AA amyloid.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnosis with one MEFV mutation; colchicine dose ceilings in children.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever with abdominal pain, chest pain, monoarthritis, erysipelas-like erythema.</li><li>Well between attacks; scrotal swelling; myalgia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Appendicitis, PFAPA, TRAPS, HIDS, CAPS, infections, IBD, Behçet, sJIA.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP, SAA, ESR in attack and between attacks.</li><li>MEFV genetic testing.</li><li>Urine protein, creatinine (amyloidosis).</li></ul>
` },

{ id: "staging", title: "FMF tool", html: `
<p>Enter details: the tool checks pattern and colchicine dose.</p>
<div class="calc" data-calc="fmfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Colchicine daily lifelong; increase to maximal tolerated dose.${r(1,2)}</li><li>NSAIDs for attacks.</li><li>Resistance/intolerance: anakinra or canakinumab.</li><li>Amyloidosis: maximal colchicine + biologics; nephrology.</li><li>Continue colchicine in pregnancy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("colchicine")}; ${dr("ibuprofen")} for attacks; anakinra/canakinumab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: dose by age; growth monitoring.</li><li>CKD: reduce colchicine; toxicity risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Monthly attacks on 2 mg colchicine", "Check adherence; anti-IL-1"],["Proteinuria in known FMF", "Amyloidosis work-up"],["Recurrent 'appendicitis' with normal appendix", "Consider FMF"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AA amyloidosis, renal failure, infertility, adhesions, growth delay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 6 months: CRP/SAA, urine protein, CBC, LFT, renal function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent fever with serositis", [F.s("CRP/SAA in and between attacks"), F.a, F.d("Typical FMF pattern?"), F.b([["Yes", F.e("MEFV test; colchicine")], ["No", F.e("Other periodic fevers")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping colchicine when well", "Amyloidosis", "Lifelong"],["Repeated laparotomy", "Adhesions", "Recognise pattern"],["Ignoring CKD dosing", "Toxicity", "Adjust dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal recessive (MEFV).")}
${qa("Intern/MO", "First-line treatment?", "Colchicine.")}
${qa("Specialist", "Define colchicine resistance?", "≥ 1 attack/month on maximal dose for ≥ 6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EULAR recommendations for FMF (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26802180/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EULAR FMF full text (via search summary). <a href="https://ard.bmj.com/content/75/4/644.full" target="_blank" rel="noopener">ARD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Colchicine, resistance, amyloidosis", "<span class='warn'>Search summary</span>", "EULAR"],["Doses by age, monitoring", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fmfcalc"]], "qc")}
` }
]
});
