/* Caroli disease and Caroli syndrome — NEW (batch N-298, 22 Dec 2026). Related: choledochal-cyst, acute-cholangitis, primary-sclerosing-cholangitis, biliary-tract-cancer, portal-vein-thrombosis, cirrhosis-adult, biliary-atresia, neonatal-cholestasis, liver-transplant-recipient, splenomegaly-approach. Sources: no search run this batch — recalled from Yonem O, Bayraktar Y (Caroli disease review, World J Gastroenterol 2007), Todani classification of choledochal cysts, EASL Clinical Practice Guidelines on cholestatic liver disease / AASLD, ARPKD consensus (Guay-Woodford 2014), cholangiocarcinoma risk ~7% (recalled), marked. Calculator: carolicalc. */
registerPage({
id: "caroli-disease",
title: "Caroli disease and Caroli syndrome",
subtitle: "A congenital non-obstructive saccular or fusiform dilatation of the intrahepatic bile ducts, from ductal plate malformation (Todani type V choledochal cyst), recalled from AASLD/EASL cholestasis and ductal plate literature. Caroli disease: duct dilatation alone; Caroli syndrome: with congenital hepatic fibrosis (portal hypertension). More common; Strongly associated with autosomal recessive polycystic kidney disease (PKHD1); also medullary sponge kidney. Clinical: recurrent cholangitis (fever, RUQ pain, jaundice), intrahepatic stones, liver abscess, and in Caroli syndrome portal hypertension (varices, splenomegaly). Cholangiocarcinoma risk is about 7% (about 100 times the population risk). Imaging: MRCP (communicating saccular dilatations); CT \"central dot sign\" (portal radicle within a dilated duct). Differentiate from PSC, polycystic liver disease and obstructive dilatation. Management: Cholangitis: antibiotics, then prophylactic rotating antibiotics if recurrent. Ursodeoxycholic acid for stones; ERCP or percutaneous drainage for stones; Localised (lobar) disease: hepatic resection, which is curative and removes cancer risk; Diffuse disease, recurrent cholangitis, decompensation or Caroli syndrome with portal hypertension: liver transplantation (combined liver–kidney in ARPKD); Portal hypertension: variceal management; Surveillance for cholangiocarcinoma; renal function monitoring;",
age: "Children and young adults (any age)", specs: ["gi","surg","paeds"],
keywords: ["Caroli disease","Caroli syndrome congenital hepatic fibrosis","intrahepatic bile duct dilatation saccular","ductal plate malformation","Todani type V choledochal cyst","autosomal recessive polycystic kidney disease PKHD1","recurrent cholangitis intrahepatic stones","central dot sign CT","cholangiocarcinoma risk","hepatic resection lobar Caroli","liver transplantation Caroli","portal hypertension varices child"],
related: ["choledochal-cyst","acute-cholangitis","primary-sclerosing-cholangitis","biliary-tract-cancer","portal-vein-thrombosis","cirrhosis-adult","biliary-atresia","neonatal-cholestasis","liver-transplant-recipient","splenomegaly-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent cholangitis with intrahepatic stones in a young patient — especially with ARPKD or portal hypertension — and MRCP showing saccular intrahepatic duct dilatations (CT central dot sign) is Caroli disease (or Caroli syndrome with congenital hepatic fibrosis); treat cholangitis, use UDCA and ERCP for stones, resect localised disease, refer diffuse or decompensated disease for transplantation, and survey for cholangiocarcinoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ducts</h4><p>Intrahepatic saccular.</p></div>
<div><h4>Syndrome</h4><p>+ hepatic fibrosis.</p></div>
<div><h4>Kidney</h4><p>ARPKD.</p></div>
<div><h4>Sign</h4><p>Central dot.</p></div>
<div><h4>Risk</h4><p>Cholangio ~7%.</p></div>
<div><h4>Cure</h4><p>Resection/transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRCP and ERCP are available at JDWNRH; recurrent cholangitis in a young person warrants MRCP — liver resection or transplantation requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 per million) ductal plate malformation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arrested ductal plate remodelling → ectatic ducts, stasis, stones, infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of transplant; prophylactic antibiotics.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, RUQ pain, jaundice, hepatomegaly, varices, renal disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PSC, polycystic liver disease, recurrent pyogenic cholangitis, obstructive dilatation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFTs, MRCP, CT, US kidneys, endoscopy for varices, CA19-9 surveillance.</li></ul>
` },

{ id: "staging", title: "Caroli management tool", html: `
<p>Tick features: the tool suggests the plan.</p>
<div class="calc" data-calc="carolicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics, UDCA, drainage, resection, transplant.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>ursodeoxycholic acid; ${dr("ceftriaxone")}; ${dr("metronidazole")}; ${dr("ciprofloxacin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with ARPKD: combined care.</li><li>Pregnancy: cholangitis risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Left lobe Caroli, recurrent cholangitis", "Left hepatectomy"],["Diffuse disease, 4 cholangitis episodes/year", "Transplant assessment"],["Variceal bleed in child with ARPKD", "Caroli syndrome — banding, transplant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cholangitis, sepsis, abscess, cholangiocarcinoma, portal hypertension, amyloidosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFTs, imaging, CA19-9, renal function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent cholangitis, young patient", [F.s("MRCP"), F.a, F.d("Saccular intrahepatic dilatation?"), F.b([["Yes", F.e("Caroli — localised: resect; diffuse: transplant")], ["No", F.e("PSC/stones/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing renal disease", "Incomplete care", "Kidney US"],["No cancer surveillance", "Late cholangio", "Monitor"],["Repeated ERCP only", "Ongoing sepsis", "Consider resection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated kidney disease?", "ARPKD.")}
${qa("Intern/MO", "CT sign?", "Central dot sign.")}
${qa("Specialist", "Cure for localised disease?", "Hepatic resection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Yonem O, Bayraktar Y. Caroli disease (WJG 2007) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EASL cholestatic liver disease guidelines (recalled). <a href="https://easl.eu/" target="_blank" rel="noopener">EASL</a></li>
<li id="ref-3">ARPKD consensus (Guay-Woodford 2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "carolicalc"]], "qc")}
` }
]
});
