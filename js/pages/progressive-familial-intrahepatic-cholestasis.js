/* Progressive familial intrahepatic cholestasis (PFIC) — NEW (batch N-318, 22 Dec 2026). Related: neonatal-cholestasis, biliary-atresia, generalised-pruritus, liver-transplant-recipient, hcc-adult, vitamin-k-deficiency-bleeding, cholestasis-pregnancy, growth-monitoring, primary-biliary-cholangitis, genetic-counselling. Sources (search summaries): PFIC review (PMC10772241 — PFIC1/2 low-GGT; PFIC3 high GGT less pruritus; PFIC4–6; IBAT inhibitors complement diversion and transplant; medical + dietary supplements first-line); odevixibat PEDFIC1 (62 patients; pruritus 58% vs 30%); NICE HST17 (odevixibat — all PFIC types); EMA maralixibat assessment; emerging drugs review (PubMed 38571480). UDCA, rifampicin, HCC surveillance, extrahepatic PFIC1 features, gene names for 4–6 recalled, marked. Calculator: pficcalc. */
registerPage({
id: "progressive-familial-intrahepatic-cholestasis",
title: "Progressive familial intrahepatic cholestasis (PFIC)",
subtitle: "Autosomal recessive defects of bile formation causing infantile cholestasis with intense itch (via search summary). Types (via search summary): Low or normal GGT: PFIC1 (ATP8B1/FIC1) and PFIC2 (ABCB11/BSEP); High GGT: PFIC3 (ABCB4/MDR3), with milder pruritus; Rarer low-GGT types: PFIC4–6 (recalled: TJP2, NR1H4, MYO5B); Treatment (via search summary): Fat-soluble vitamins, MCT fat and calories; IBAT inhibitors (odevixibat, maralixibat) improve pruritus; odevixibat PEDFIC1 response about 58% vs 30% placebo; Surgical biliary diversion; liver transplantation; Recalled: UDCA (helps PFIC3), rifampicin and cholestyramine for itch; PFIC2 carries HCC risk (surveillance); PFIC1 has extrahepatic features (diarrhoea, pancreatitis, deafness) that persist after transplant.",
age: "Infants and children", specs: ["gi","paeds"],
keywords: ["progressive familial intrahepatic cholestasis","low GGT cholestasis infant","BSEP deficiency ABCB11","FIC1 ATP8B1","MDR3 ABCB4 high GGT","severe pruritus child cholestasis","odevixibat maralixibat","IBAT inhibitor","partial external biliary diversion","fat-soluble vitamin deficiency","HCC BSEP surveillance","liver transplant child cholestasis"],
related: ["neonatal-cholestasis","biliary-atresia","generalised-pruritus","liver-transplant-recipient","hcc-adult","vitamin-k-deficiency-bleeding","cholestasis-pregnancy","growth-monitoring","primary-biliary-cholangitis","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with cholestatic jaundice, severe itch and a normal or low GGT (despite cholestasis) should be investigated for PFIC — genetic testing, vitamin K and fat-soluble vitamin replacement, MCT-rich nutrition, itch control (UDCA, rifampicin, IBAT inhibitors such as odevixibat), and referral for biliary diversion or transplantation; survey BSEP deficiency for HCC.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Cholestasis, low GGT.</p></div>
<div><h4>Itch</h4><p>Severe.</p></div>
<div><h4>Types</h4><p>1/2 low, 3 high GGT.</p></div>
<div><h4>Drug</h4><p>IBAT inhibitor.</p></div>
<div><h4>Surgery</h4><p>Diversion, transplant.</p></div>
<div><h4>PFIC2</h4><p>HCC risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cholestatic infants need urgent vitamin K and paediatric referral; genetic tests, IBAT inhibitors and transplantation require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; 10–15% of childhood cholestasis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective canalicular transporters → bile acid retention.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diversion vs IBAT inhibitor first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jaundice, itch, poor growth, rickets, bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Biliary atresia, Alagille, bile acid synthesis defects, infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT (GGT), bile acids, INR, vitamins, US, genetic panel, biopsy.</li></ul>
` },

{ id: "staging", title: "PFIC tool", html: `
<p>Enter values: the tool suggests a type and plan.</p>
<div class="calc" data-calc="pficcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nutrition, itch, surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_k")}; ursodeoxycholic acid; ${dr("rifampicin")}; cholestyramine; odevixibat (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: PFIC3 cirrhosis, ICP, gallstones.</li><li>Pregnancy: ICP in carriers.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant, bilirubin high, GGT normal", "PFIC 1/2 panel"],["Scratching to bleed", "IBAT inhibitor"],["PFIC2 with rising AFP", "HCC imaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cirrhosis, HCC, growth failure, bleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth, vitamins, AFP/US (PFIC2).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant cholestasis", [F.s("Exclude biliary atresia; check GGT"), F.a, F.d("GGT low/normal?"), F.b([["Yes", F.e("PFIC1/2 (or 4–6) — genetics")], ["No", F.e("PFIC3/other high-GGT causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal GGT reassures", "Missed PFIC", "Low GGT is a clue"],["No vitamin K", "Bleeding", "Give"],["Ignoring itch", "Poor QoL", "Treat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal recessive.")}
${qa("Intern/MO", "GGT in PFIC1/2?", "Low/normal.")}
${qa("Specialist", "Drug class?", "IBAT inhibitors.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PFIC review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10772241/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NICE HST17 odevixibat (via search summary). <a href="https://www.nice.org.uk/guidance/HST17/chapter/2-the-condition" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Emerging drugs for PFIC (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38571480/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, IBAT", "<span class='warn'>Search summary</span>", "Reviews/NICE"],["UDCA, HCC", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pficcalc"]], "qc")}
` }
]
});
