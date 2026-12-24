/* Secondary sclerosing cholangitis (incl. SSC in critically ill patients) — NEW (batch N-318, 22 Dec 2026). Related: primary-sclerosing-cholangitis, acute-cholangitis, igg4-related-disease, recurrent-pyogenic-cholangitis, liver-transplant-recipient, post-intensive-care-syndrome, sepsis-adult, covid-19, biliary-tract-cancer, hiv-adult. Sources (search summaries): Gudnason & Björnsson, SSC in critically ill patients (Clin Exp Gastroenterol 2017, Dovepress — new cholestatic disease after ICU; ~10× rarer than PSC; ~250 cases; ischaemia/shock; differential IgG4, AIDS, ischaemic, eosinophilic, PSC); Brooling & Leal (Curr Gastroenterol Rep 2017); reviews PMC7113589, PMC5491618; Endoscopy 2015 (MELD and renal function predict); 2022 meta-analysis (PMC8942010 — transplantation excellent outcome). Other causes, casts, supportive measures recalled, marked. Calculator: sscholcalc. */
registerPage({
id: "secondary-sclerosing-cholangitis",
title: "Secondary sclerosing cholangitis (incl. SSC in critically ill patients)",
subtitle: "Progressive cholestatic bile duct injury with a known cause, unlike PSC. SSC-CIP (via search summary): occurs after ICU treatment in people without prior liver disease, probably from ischaemia (shock, hypotension, SIRS/sepsis); about 10 times rarer than PSC. Differentials and causes (via search summary): IgG4-related sclerosing cholangitis, AIDS cholangiopathy, ischaemic cholangiopathy, eosinophilic cholangitis, PSC. Recalled other causes: recurrent stones, surgical injury, hepatic artery thrombosis after transplant, intra-arterial chemotherapy, recurrent pyogenic cholangitis, severe COVID-19. Prognosis (via search summary): rapid progression and poor outcome; liver transplantation gives excellent long-term results; MELD and renal function predict outcome. Recalled: biliary casts on ERCP; supportive care with endoscopic cast/sludge removal and antibiotics for cholangitis; UDCA has unproven benefit.",
age: "Adults (often post-ICU)", specs: ["gi","medicine"],
keywords: ["secondary sclerosing cholangitis","SSC critically ill patients","cholestasis after ICU","biliary casts ERCP","ischaemic cholangiopathy shock","IgG4 sclerosing cholangitis","AIDS cholangiopathy","post-COVID cholangiopathy","rising ALP GGT after sepsis","MRCP beaded ducts","liver transplantation cholangitis","recurrent cholangitis casts"],
related: ["primary-sclerosing-cholangitis","acute-cholangitis","igg4-related-disease","recurrent-pyogenic-cholangitis","liver-transplant-recipient","post-intensive-care-syndrome","sepsis-adult","covid-19","biliary-tract-cancer","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent rising ALP/GGT and jaundice in a patient recovering from shock, sepsis or prolonged ICU care (including severe COVID-19) suggests secondary sclerosing cholangitis — confirm by MRCP, exclude stones, IgG4 disease, HIV cholangiopathy and ischaemic transplant causes, clear casts and treat cholangitis endoscopically, and refer early for transplant assessment because progression is often rapid.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Setting</h4><p>Post-ICU.</p></div>
<div><h4>Cause</h4><p>Ischaemia.</p></div>
<div><h4>Labs</h4><p>ALP, GGT high.</p></div>
<div><h4>ERCP</h4><p>Casts.</p></div>
<div><h4>Exclude</h4><p>IgG4, PSC.</p></div>
<div><h4>Cure</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRCP and ERCP are at JDWNRH; liver transplant requires referral abroad — refer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasingly recognised (including post-COVID) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Peribiliary plexus ischaemia → biliary epithelial necrosis → casts → strictures.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of UDCA.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jaundice, pruritus, cholangitis, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis cholestasis, drug injury, PSC, IgG4, obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT, IgG4, HIV, MRCP, ERCP (casts), elastography.</li></ul>
` },

{ id: "staging", title: "SSC tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="sscholcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, endoscopic, transplant.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} for cholangitis; cholestyramine for pruritus.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-transplant: hepatic artery Doppler.</li><li>HIV: CD4, opportunistic infections.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ALP 900 after 6 weeks ICU", "MRCP — SSC-CIP"],["Raised IgG4 + strictures", "Steroid trial"],["Recurrent cholangitis + casts", "ERCP; transplant referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cholangitis, abscess, biliary cirrhosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFT, MELD; transplant team.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cholestasis after ICU", [F.s("US + MRCP"), F.a, F.d("Strictures/casts?"), F.b([["Yes", F.e("SSC: ERCP, transplant referral")], ["No", F.e("Drug/sepsis cholestasis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming sepsis cholestasis", "Late diagnosis", "MRCP if persistent"],["Missing IgG4", "Treatable", "Test IgG4"],["Late transplant referral", "Poor outcome", "Early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main mechanism?", "Ischaemia.")}
${qa("Intern/MO", "ERCP finding?", "Biliary casts.")}
${qa("Specialist", "Definitive therapy?", "Liver transplant.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SSC-CIP review (via search summary). <a href="https://www.dovepress.com/secondary-sclerosing-cholangitis-in-critically-ill-patients-current-pe-peer-reviewed-fulltext-article-CEG" target="_blank" rel="noopener">Dovepress</a></li>
<li id="ref-2">SSC review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7113589/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">SSC transplant meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8942010/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SSC-CIP, prognosis", "<span class='warn'>Search summary</span>", "Reviews"],["Causes, casts", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sscholcalc"]], "qc")}
` }
]
});
