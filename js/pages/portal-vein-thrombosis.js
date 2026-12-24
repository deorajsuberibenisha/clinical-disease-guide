/* Portal vein thrombosis — NEW (batch N-152, 22 Dec 2026, session fac334e4). Sources (search summaries): ACG 2020 hepatic and mesenteric circulation guideline (Doppler ultrasound first; anticoagulation for all non-cirrhotic acute symptomatic PVT/MVT without contraindication; at least 6 months when reversible cause and no thrombophilia; indefinite with permanent thrombophilia; pain out of proportion suggests PVT/MVT); BSG web education (spontaneous recanalisation unlikely in acute non-cirrhotic PVT; 6 months if transient cause; EASL/Baveno support indefinite in chronic with thrombophilia); AGA 2025 cirrhosis PVT update (observe with 3-monthly imaging for recent intrahepatic/< 50%; consider anticoagulation for recent > 50% or main PV/mesenteric; not for chronic complete with collaterals); Clin Liver Dis 2023 (recent < 6 months vs chronic); Kodali & Singal 2020 (start as soon as possible unless bowel gangrene/perforation needing surgery); Clin Liver Dis 2018 (endoscopy for varices, non-selective beta-blocker or banding). Bhutan STG: no section. Marked: drug choice details (expert). */
registerPage({
id: "portal-vein-thrombosis",
title: "Portal Vein Thrombosis",
subtitle: "Clot in the portal vein: in a non-cirrhotic patient it causes abdominal pain and needs anticoagulation at once; in cirrhosis it is often found on a scan and the decision depends on how recent and how extensive it is. Always check for bowel ischaemia and varices.",
age: "Adults and children", specs: ["gi","medicine"],
keywords: ["portal vein thrombosis","PVT","mesenteric vein thrombosis","portal cavernoma","non-cirrhotic portal hypertension","extrahepatic portal vein obstruction","EHPVO","anticoagulation portal vein","cirrhosis PVT"],
related: ["budd-chiari-syndrome","cirrhosis-adult","ugib-adult","vte-adult","mesenteric-ischaemia","pancreatitis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnose with <b>Doppler ultrasound</b>, then CT for extent and bowel.${r(1)} <b>Non-cirrhotic acute PVT: anticoagulate now</b>, for at least <b>6 months</b> (indefinitely if a permanent thrombophilia).${r(1,2)} <b>Cirrhosis</b>: anticoagulate recent (&lt; 6 months) clot that is &gt; 50% occlusive or involves the main portal or mesenteric veins; observe small intrahepatic clots; not for old complete clots with collaterals.${r(3)} Screen for varices.${r(4)}</p>
<div class="glance">
<div><h4>Test</h4><p>Doppler US, CT.</p></div>
<div><h4>No cirrhosis</h4><p>Anticoagulate ≥ 6 months.</p></div>
<div><h4>Cirrhosis</h4><p>Depends on age/extent.</p></div>
<div><h4>Danger</h4><p>Bowel ischaemia.</p></div>
<div><h4>Varices</h4><p>Endoscopy.</p></div>
<div><h4>Cause</h4><p>Infection, pancreatitis, thrombophilia, cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Doppler ultrasound is available at regional and referral hospitals; children with splenomegaly and variceal bleeding but normal liver tests (extrahepatic portal vein obstruction) need referral ${LB.loc()}. Warfarin with INR monitoring is the usual long-term option ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Classification", html: `
${tbl(["Type", "Definition"], [["Recent", "Present < 6 months"],["Chronic", "> 6 months; cavernoma (collaterals)"],["Extent", "Partial or occlusive; intrahepatic, main PV, SMV/splenic"]])}
<p>${r(5)}</p>
` },

{ id: "patho", title: "Causes", html: `
<ul><li>Local: cirrhosis, pancreatitis, appendicitis/diverticulitis, umbilical sepsis in neonates, surgery, cancer.${r(6)}</li><li>Systemic: thrombophilia, myeloproliferative neoplasm, pregnancy/OCP ${LB.exp()}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Chronic non-cirrhotic PVT", "Indefinite (EASL/Baveno) vs individualised (BSG notes limited Asian data)", "Specialist decision"],["DOACs", "Increasingly used; warfarin/LMWH traditional", "LMWH → warfarin unless specialist prefers DOAC"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute: abdominal pain (out of proportion), fever, ileus; bloody diarrhoea or peritonitis = bowel infarction.${r(1)}</li><li>Chronic: variceal bleeding, splenomegaly, hypersplenism, often normal liver tests (non-cirrhotic).${r(4)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Budd-Chiari", "Hepatic vein outflow"],["Cirrhosis with portal hypertension", "Liver tests, imaging"],["Mesenteric arterial ischaemia", "AF, arterial occlusion on CT"],["Pancreatic cancer", "Mass"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Doppler ultrasound", "First test"],["Contrast CT/MRI", "Extent, bowel, cause"],["CBC, LFT, INR", "Baseline, hypersplenism"],["Thrombophilia/JAK2 screen", "Non-cirrhotic, no local cause"],["Upper endoscopy", "Varices"]])}
<p>${r(1,4)}</p>
` },

{ id: "staging", title: "PVT anticoagulation tool", html: `
<p>Choose cirrhosis status, clot age and extent: the tool advises anticoagulation, observation or surgery.</p>
<div class="calc" data-calc="pvtplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Bowel ischaemia/peritonitis: urgent surgery plus anticoagulation.${r(6)}</li><li>Non-cirrhotic acute: ${dr("enoxaparin")} therapeutic, then ${dr("warfarin")} (INR 2–3) for ≥ 6 months; indefinite if permanent thrombophilia.${r(1)}</li><li>Cirrhosis: per extent and age (see tool); repeat imaging every 3 months when observing.${r(3)}</li><li>Varices: banding or non-selective beta-blocker before/with anticoagulation.${r(4)}</li><li>Treat the cause (sepsis, pancreatitis).</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("enoxaparin"), "1 mg/kg 12-hourly initial " + LB.exp()],[dr("warfarin"), "Long term, INR 2–3"],[dr("heparin_ufh"), "If surgery likely or severe kidney disease"],[dr("propranolol"), "Varices"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: extrahepatic portal vein obstruction (umbilical catheter/sepsis history) presents with variceal bleeding; specialist care ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Post-pancreatitis, new PVT, pain", "Anticoagulate; treat pancreatitis"],["Cirrhosis, incidental partial intrahepatic PVT", "Observe, repeat imaging 3 months"],["Child with haematemesis, big spleen, normal LFT", "Think EHPVO — endoscopy, refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel infarction, variceal bleeding, portal biliopathy, hypersplenism ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging at 3–6 months for recanalisation; INR monitoring; variceal surveillance ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Portal vein thrombosis", [F.s("Bowel ischaemia?"), F.a, F.b([["Yes", F.e("Surgery + anticoagulation")], ["No", F.s("Cirrhosis?")]]), F.a, F.b([["No", F.e("Anticoagulate ≥ 6 months")], ["Yes", F.e("By age and extent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing PVT in post-op/pancreatitis pain", "Bowel infarction", "Doppler/CT"],["Anticoagulating without variceal check", "Bleeding", "Endoscopy"],["Stopping after 6 months with thrombophilia", "Recurrence", "Indefinite"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First imaging?", "Doppler ultrasound.")}
${qa("Intern/MO", "Duration in non-cirrhotic PVT with reversible cause?", "At least 6 months.")}
${qa("Specialist", "Cirrhotic PVT not to anticoagulate?", "Chronic complete occlusion with collaterals.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American College of Gastroenterology 2020: Disorders of the hepatic and mesenteric circulation — summary.</li>
<li id="ref-2">British Society of Gastroenterology: Anticoagulation for PVT — summary.</li>
<li id="ref-3">AGA Clinical Practice Update: PVT in cirrhosis. Gastroenterology 2025 — abstract.</li>
<li id="ref-4">Clin Liver Dis 2018 (PMC6467124) — summary.</li>
<li id="ref-5">Clin Liver Dis 2023 (PMC10473309) — summary.</li>
<li id="ref-6">Kodali S, Singal AK. Clin Liver Dis 2020 (PMC7609702) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guidelines", "<span class='warn'>Search summaries</span>", "ACG, AGA, BSG"],["Bhutan STG", "<span class='warn'>No section</span>", ""],["Doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pvtplan"]], "qc")}
` }
]
});
