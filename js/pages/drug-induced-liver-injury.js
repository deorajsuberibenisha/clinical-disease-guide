/* Drug-induced liver injury — NEW (batch N-462, 22 Dec 2026). Related: att-hepatotoxicity, paracetamol-poisoning, acute-liver-failure-adult, jaundice-adult-approach, hepatitis-adult, autoimmune-hepatitis-adult, alcoholic-hepatitis, cirrhosis-adult, immune-checkpoint-inhibitor-toxicity, methotrexate-toxicity. Sources (search summaries): ACG clinical guideline on idiosyncratic drug-induced liver injury, Chalasani et al., 30 April 2021, PMID 33929376 (replacing the 2014 guideline; strong recommendation against re-exposure especially after aminotransferase elevation above five times normal, Hy's law or jaundice; prompt discontinuation when biochemistries rise rapidly or there is liver dysfunction; exclusion of other causes including a flare of underlying chronic liver disease; consideration of Wilson disease and Budd-Chiari syndrome, caeruloplasmin screening under 40 years, imaging to exclude biliary pathology); teaching summaries of causality instruments including the Roussel Uclaf method and of Hy's law as 10% mortality with the three criteria, wording unverified against the 2021 paper; Healio summary of the guideline's release. Full scoring criteria were not retrieved. The R ratio framework, the drugs that cause most cases including the delayed cholestatic co-amoxiclav pattern and unreported herbal and bodybuilding supplements, jaundice as the prognostic trigger for admission and a rising INR for transplant referral, the limited role of corticosteroids, and the danger of rechallenge recalled, marked. Calculator: dilinjcalc. */
registerPage({
id: "drug-induced-liver-injury",
title: "Drug-induced liver injury",
subtitle: "American College of Gastroenterology guideline and summaries (via search summary): the 2021 guideline by Chalasani and colleagues, published on 30 April 2021, covers the diagnosis and management of idiosyncratic drug-induced liver injury and replaced the 2014 guideline; causality assessment instruments include the Roussel Uclaf Causality Assessment Method alongside the Maria and Victorino scale and the DDW-Japan 2004 scale; Hy's law is described in a teaching summary as a mortality-risk marker giving 10% mortality if all three of an alanine or aspartate aminotransferase above three times the upper limit of normal, a total bilirubin above twice the upper limit without initial cholestasis, and no other reason found, wording that should be verified in the 2021 paper; the condition is a diagnosis of exclusion, careful history taking and thorough work-up for competing aetiologies being essential for timely diagnosis, with consideration of Wilson disease and Budd-Chiari syndrome when clinically appropriate, screening for Wilson disease with caeruloplasmin particularly in patients under 40 years, and imaging to exclude biliary pathology in hepatocellular or mixed injury; the guideline strongly recommends against re-exposure to a suspected drug, especially if the initial injury was associated with significant aminotransferase elevation such as more than five times the upper limit of normal, Hy's law or jaundice, recommends prompt discontinuation of suspected agents especially when liver biochemistries are rising rapidly or there is evidence of liver dysfunction, and for patients with chronic liver disease recommends exclusion of other more common causes including a flare of the underlying disease; the full scoring criteria were not retrieved. Recalled: the practical framework that makes this manageable at the bedside is to classify the injury by the R RATIO on the first set of liver tests, dividing the alanine aminotransferase by its upper limit and the alkaline phosphatase by its, since a ratio of 5 or more is hepatocellular and behaves like a viral hepatitis, 2 or less is cholestatic and raises obstruction, and between them is mixed — and this single calculation directs the imaging and the differential far better than the drug list does; the drugs that actually cause most cases in practice are not the exotic ones but CO-AMOXICLAV, which characteristically causes a cholestatic injury beginning one to six WEEKS AFTER the course has finished so that nobody connects the two, antituberculous drugs, flucloxacillin, non-steroidal anti-inflammatory drugs, and above all HERBAL AND TRADITIONAL REMEDIES AND BODYBUILDING SUPPLEMENTS, which patients do not regard as medicines and will deny taking unless asked about by name; the prognostic point that determines admission is jaundice, because a hepatocellular injury with jaundice carries the roughly 10% mortality of Hy's law, so a jaundiced patient with a transaminitis needs observation and coagulation studies rather than outpatient repeat tests, and a rising INR is the signal for transplant referral; the management is dechallenge plus supportive care, with corticosteroids reserved for injury with autoimmune features or checkpoint inhibitors and of no proven value otherwise, and N-acetylcysteine used for paracetamol and considered for other acute liver failure; and rechallenge is forbidden after significant injury because the second reaction is typically faster and more severe.",
age: "Adults, occasionally children", specs: ["gi","medicine"],
keywords: ["drug-induced liver injury","calculate the R ratio first","co-amoxiclav weeks after the course","ask about herbal and bodybuilding supplements","hy's law and jaundice","diagnosis of exclusion","never rechallenge","rising INR means transplant referral"],
related: ["att-hepatotoxicity","paracetamol-poisoning","acute-liver-failure-adult","jaundice-adult-approach","hepatitis-adult","autoimmune-hepatitis-adult","alcoholic-hepatitis","cirrhosis-adult","immune-checkpoint-inhibitor-toxicity","methotrexate-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Calculate the R RATIO on the first liver tests — alanine aminotransferase over its upper limit divided by alkaline phosphatase over its: 5 or more hepatocellular, 2 or less cholestatic. Ask by name about HERBAL remedies and bodybuilding supplements, which patients do not call medicines. Co-amoxiclav typically strikes one to six WEEKS AFTER the course ended. Jaundice with a transaminitis means Hy's law and admission.${r(1,2)}</p>
<div class="glance">
<div><h4>First</h4><p>R ratio.</p></div>
<div><h4>Ask</h4><p>Herbals.</p></div>
<div><h4>Classic</h4><p>Co-amoxiclav.</p></div>
<div><h4>Timing</h4><p>After the course.</p></div>
<div><h4>Danger</h4><p>Jaundice.</p></div>
<div><h4>Never</h4><p>Rechallenge.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask specifically about traditional and herbal remedies and about bodybuilding or weight-loss supplements, which patients will not volunteer as medicines. Remember that co-amoxiclav injury begins WEEKS after the course has finished, so the drug history must reach back a month or two. A jaundiced patient with raised transaminases needs admission and clotting studies, not an outpatient repeat ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Idiosyncratic liver injury from drugs, herbs or supplements; a diagnosis of exclusion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune-mediated or metabolic idiosyncratic injury to hepatocytes or bile ducts, independent of dose, with genetic susceptibility; the pattern determines the clinical course.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Causality instruments differ and the guideline's full criteria were not retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Nausea, fatigue, right upper quadrant discomfort, then jaundice and pruritus; sometimes rash, fever and eosinophilia.</li><li>Onset days to months after starting, and for co-amoxiclav typically one to six WEEKS AFTER the course has finished.</li><li>Hepatocellular, cholestatic or mixed pattern by the R ratio; jaundice with hepatocellular injury carries about 10% mortality.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Viral hepatitis", "Serology and nucleic acid testing"],["Biliary obstruction", "Ultrasound; dilated ducts"],["Autoimmune hepatitis", "Autoantibodies, raised immunoglobulin G, biopsy"],["Wilson disease", "Caeruloplasmin, especially under 40 years"],["Budd-Chiari syndrome", "Doppler of hepatic veins; ascites"],["Ischaemic hepatitis", "Hypotensive episode; very high transaminases falling fast"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Liver tests with the R RATIO calculated; bilirubin, albumin and INR for severity.</li><li>Viral serology, autoantibodies and immunoglobulins, caeruloplasmin under 40 years, ultrasound with Doppler.</li><li>A complete drug, herbal and supplement history reaching back two months; biopsy where the diagnosis remains unclear.</li></ul>
` },

{ id: "staging", title: "Liver injury tool", html: `
<p>Enter transaminases, alkaline phosphatase, bilirubin and INR: the tool classifies the pattern and applies Hy's law.</p>
<div class="calc" data-calc="dilinjcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>STOP the suspected agent promptly, particularly where biochemistries are rising rapidly or there is liver dysfunction.${r(1,2)}</li><li>Admit and check coagulation where there is jaundice; refer for transplant assessment if the INR rises or encephalopathy develops.</li><li>${dr("prednisolone")} only for injury with autoimmune features or from checkpoint inhibitors; ${dr("acetylcysteine")} for paracetamol and considered in acute liver failure.</li><li>NEVER rechallenge after significant injury — the second reaction is typically faster and more severe. Record the drug as a documented reaction.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Co-amoxiclav, antituberculous drugs, flucloxacillin, non-steroidals, herbal remedies and bodybuilding supplements cause most cases.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients with chronic liver disease: exclude a flare of the underlying disease first.</li><li>Patients under 40 years: screen for Wilson disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drug stopped weeks ago", "Still the likely cause — especially co-amoxiclav"],["Patient denies taking medicines", "Ask about herbals and supplements by name"],["Jaundice with high transaminases", "Hy's law: admit, check INR"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute liver failure, chronic cholestasis and ductopenia, cirrhosis, death or need for transplantation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Liver tests until normalised; document the reaction and warn the patient and their records against re-exposure.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal liver tests on treatment", [F.s("Calculate the R ratio; full drug, herbal and supplement history over two months; viral, autoimmune and Wilson screening; ultrasound"), F.a, F.d("Jaundice with hepatocellular injury?"), F.b([["Yes", F.e("Hy's law range: stop the drug, admit, check INR, consider transplant referral")], ["No", F.e("Stop the drug and monitor liver tests to resolution; never rechallenge")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about supplements", "The cause is missed", "Ask by name"],["Discounting a finished course", "Co-amoxiclav strikes weeks later", "Take a two-month history"],["Rechallenging", "Faster, more severe reaction", "Document and forbid it"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does an R ratio of 5 or more mean?", "Hepatocellular injury.")}
${qa("Intern/MO", "Which antibiotic classically causes delayed cholestasis?", "Co-amoxiclav.")}
${qa("Specialist", "What does Hy's law predict?", "About 10% mortality in hepatocellular injury with jaundice.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACG clinical guideline: idiosyncratic drug-induced liver injury (via search summary). <a href="https://www.guidelinecentral.com/guideline/325648" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-2">ACG releases guidelines for managing suspected drug-induced liver injury (via search summary). <a href="https://www.healio.com/news/hepatology/20210503/acg-releases-guidelines-for-managing-suspected-druginduced-liver-injury" target="_blank" rel="noopener">Healio</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline date and scope, recommendations against re-exposure and for prompt discontinuation, exclusion of other causes, Wilson and Budd-Chiari consideration, causality instruments, Hy's law wording", "<span class='warn'>Search summary</span>", "ACG 2021/teaching summaries"],["R ratio framework, the commonest causative drugs including the delayed co-amoxiclav pattern and unreported supplements, jaundice as the admission trigger and INR for transplant referral, limited role of corticosteroids, danger of rechallenge", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dilinjcalc"]], "qc")}
` }
]
});
