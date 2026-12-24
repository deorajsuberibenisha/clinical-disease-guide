/* Recurrent pyogenic cholangitis (oriental cholangiohepatitis, hepatolithiasis) — NEW (batch N-317, 22 Dec 2026). Related: acute-cholangitis, choledocholithiasis, clonorchiasis-opisthorchiasis, soil-transmitted-helminths-adult, biliary-tract-cancer, liverabscess-adult, primary-sclerosing-cholangitis, gallstones-adult, sepsis-adult, choledochal-cyst. Sources (search summaries): StatPearls RPC (endemic East/SE Asia); reviews (PMC4558289 — ERCP for large ducts; hepatectomy for third-order high burden; PMC4113261, PMC6529165); Canadian J Surg series (Clonorchis indirect; ova ~25%); Koh 2013 (PMC3677639 — antibiotics + ERCP/percutaneous); Hong Kong series (hepaticojejunostomy primary; hepatectomy for complicated); Korean CCA data (Kim 2015 — 6.8%, 3.3% vs 10.4%; bilateral atrophy risk; PMC11036492). Segment predominance, Ascaris, imaging, praziquantel, surveillance recalled, marked. Calculator: rpccalc. */
registerPage({
id: "recurrent-pyogenic-cholangitis",
title: "Recurrent pyogenic cholangitis (oriental cholangiohepatitis, hepatolithiasis)",
subtitle: "Recurrent bacterial cholangitis with intrahepatic pigment stones and strictures, endemic in East and Southeast Asia; Clonorchis is implicated, though evidence is indirect (via search summary). Recalled: left lateral segment predominance; Ascaris also implicated; repeated fever, jaundice, RUQ pain. Management (via search summary): Acute: broad-spectrum antibiotics plus decompression by ERCP or percutaneous drainage; Definitive: ERCP for large-duct disease; hepatectomy for high stone burden in segmental ducts or an atrophic segment; Hepaticojejunostomy is preferred by some centres; hepatectomy is favoured by others to prevent recurrence; Cholangiocarcinoma risk (via search summary): about 6.8% overall; 10.4% with residual stones vs 3.3% after complete clearance; atrophy is a risk factor. Recalled: MRCP/CT to map stones; cholangioscopy; access loop; treat parasites with praziquantel; long-term surveillance.",
age: "Adults (20–50) in endemic areas", specs: ["gi","surg","id"],
keywords: ["recurrent pyogenic cholangitis","oriental cholangiohepatitis","hepatolithiasis","intrahepatic pigment stones","left lobe atrophy stones","Clonorchis Ascaris biliary","recurrent fever jaundice Asia","ERCP percutaneous drainage stones","hepatectomy hepatolithiasis","hepaticojejunostomy access loop","cholangiocarcinoma hepatolithiasis","MRCP intrahepatic strictures"],
related: ["acute-cholangitis","choledocholithiasis","clonorchiasis-opisthorchiasis","soil-transmitted-helminths-adult","biliary-tract-cancer","liverabscess-adult","primary-sclerosing-cholangitis","gallstones-adult","sepsis-adult","choledochal-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Repeated attacks of fever, jaundice and right upper quadrant pain in someone from an endemic Asian area, with intrahepatic stones and strictures (often left lobe), is recurrent pyogenic cholangitis — treat acute attacks with antibiotics and biliary drainage, map stones by MRCP/CT, aim for complete clearance (endoscopic/percutaneous for large ducts, hepatectomy for an atrophic stone-filled segment), and survey for cholangiocarcinoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Where</h4><p>East/SE Asia.</p></div>
<div><h4>Stones</h4><p>Intrahepatic.</p></div>
<div><h4>Acute</h4><p>Antibiotics + drain.</p></div>
<div><h4>Definitive</h4><p>Clearance/hepatectomy.</p></div>
<div><h4>Risk</h4><p>Cholangiocarcinoma.</p></div>
<div><h4>Parasites</h4><p>Clonorchis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ERCP is available at JDWNRH; complex hepatolithiasis requiring hepatectomy may need referral; consider parasitic causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Declining with development but still seen ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bacterial beta-glucuronidase → pigment stones → strictures → stasis → recurrence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hepatectomy vs drainage.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Charcot triad, sepsis, liver abscess, atrophy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PSC, choledocholithiasis, cholangiocarcinoma, Caroli.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT, cultures, US, CT, MRCP, stool ova, CA19-9.</li></ul>
` },

{ id: "staging", title: "RPC tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="rpccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drain, clear, resect.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} + ${dr("metronidazole")}; praziquantel for flukes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: high sepsis mortality.</li><li>Pregnancy: drainage as needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Septic shock, dilated ducts", "Urgent drainage"],["Atrophic left lobe full of stones", "Left lateral hepatectomy"],["Stricture with mass", "Exclude cholangiocarcinoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, abscess, biliary cirrhosis, cholangiocarcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging for residual stones and malignancy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent cholangitis + intrahepatic stones", [F.s("Antibiotics; drain if septic"), F.a, F.d("Localised atrophic segment?"), F.b([["Yes", F.e("Hepatectomy")], ["No", F.e("Endoscopic/percutaneous clearance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Cholecystectomy only", "Recurrence", "Map ducts"],["Residual stones", "Cancer risk", "Complete clearance"],["No surveillance", "Missed CCA", "Imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Stone type?", "Pigment, intrahepatic.")}
${qa("Intern/MO", "Acute treatment?", "Antibiotics + drainage.")}
${qa("Specialist", "Long-term risk?", "Cholangiocarcinoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RPC/hepatolithiasis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4558289/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">RPC characteristics and recurrence (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3677639/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Hepatolithiasis and cholangiocarcinoma (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11036492/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Management, CCA risk", "<span class='warn'>Search summary</span>", "Reviews"],["Anatomy, praziquantel", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rpccalc"]], "qc")}
` }
]
});
