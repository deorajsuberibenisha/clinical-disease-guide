/* Stress ulcer prophylaxis in critically ill adults — NEW (batch N-214, 22 Dec 2026). Related: ugib-adult, mechanical-ventilation, sepsis-adult, shock-adult, clostridioides-difficile, hospital-acquired-pneumonia, polypharmacy-deprescribing, cirrhosis-adult, burns-adult, headinjury-adult. Sources (search summaries): SCCM/ASHP 2024 Guideline for the Prevention of Stress-Related GI Bleeding in Critically Ill Adults (SCCM guideline page; Crit Care Med 52(8):e421–e430; Duke, McMaster, Region H, KU records; HelixTalk 185; PubMed 41655594; UAB 2025 trauma SUP protocol; Advocate Health CE slides 2026; J Intensive Care Soc 2025): 18 international experts, 13 PICO recommendations; SUP for coagulopathy, shock, chronic liver disease, possibly neurocritical care; PPIs and H2RAs equally preferred IV or oral; stop before ICU transfer; SUP-ICU, PEPTIC (~27,000 patients, 50 units) and REVISE (NEJM 2024;391:9–20) inform evidence; institutional protocol still prefers PPI (discrepancy). Bleeding incidence, mechanical ventilation, REVISE outcomes, harms, sucralfate, enteral feeding recalled, marked. Calculator: supcalc. */
registerPage({
id: "stress-ulcer-prophylaxis",
title: "Stress ulcer prophylaxis in critically ill adults",
subtitle: "Stress-related mucosal damage occurs in most ICU patients, but clinically important GI bleeding is now uncommon (about 1–4%). It is linked to splanchnic hypoperfusion and impaired mucosal defence, and carries increased mortality. The 2024 SCCM/ASHP guideline (13 recommendations, 18 international experts) recommends stress ulcer prophylaxis (SUP) for critically ill adults at risk: coagulopathy (platelets < 50, INR > 1.5), shock, and chronic liver disease, with a weaker suggestion for neurocritical care (brain or spinal cord injury, burns). Many centres also include invasive mechanical ventilation for > 48 hours, especially without enteral nutrition (REVISE 2024: pantoprazole reduced clinically important bleeding in ventilated patients without increasing pneumonia or C. difficile, with no mortality difference). Do not use SUP in patients without risk factors. PPIs and H2RAs are equally preferred (IV or enteral); sucralfate is not preferred. Enteral feeding is protective. Stop SUP when risk factors resolve, and before ICU transfer or discharge, to prevent inappropriate continuation (a major source of unnecessary PPI use). Potential harms are hospital-acquired pneumonia, C. difficile infection, drug interactions and possible higher mortality in sicker patients with PPIs (PEPTIC and SUP-ICU signals debated). Institutional protocols differ in preferring PPI over H2RA.",
age: "Adults (ICU)", specs: ["medicine","emerg","surg"],
keywords: ["stress ulcer prophylaxis","SUP","stress-related mucosal disease","ICU GI bleeding prevention","PPI in ICU","H2 receptor antagonist ICU","SCCM ASHP 2024 guideline","REVISE trial","PEPTIC trial","SUP-ICU","coagulopathy shock prophylaxis","deprescribing PPI after ICU"],
related: ["ugib-adult","mechanical-ventilation","sepsis-adult","shock-adult","hospital-acquired-pneumonia","polypharmacy-deprescribing","cirrhosis-adult","burns-adult","headinjury-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SCCM/ASHP 2024: SUP for coagulopathy, shock, chronic liver disease (± neurocritical care); PPI = H2RA; stop before ICU transfer.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Coagulopathy, shock.</p></div>
<div><h4>Also</h4><p>Liver disease, ventilated.</p></div>
<div><h4>Drug</h4><p>PPI or H2RA.</p></div>
<div><h4>Not</h4><p>Low-risk patients.</p></div>
<div><h4>Stop</h4><p>Before transfer.</p></div>
<div><h4>Protect</h4><p>Enteral feeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Omeprazole and famotidine are on the formulary — review every ICU/HDU patient's acid suppression daily and stop it at ward transfer unless there is another indication ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Inappropriate continuation after ICU is common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal ischaemia, reduced bicarbonate and mucus, acid back-diffusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PPI vs H2RA preference; ventilation as an indication.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Overt bleeding (haematemesis, melaena) or clinically important bleeding with haemodynamic change/transfusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Peptic ulcer, varices, oesophagitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Platelets, INR; Hb monitoring.</li><li>Endoscopy if bleeding.</li></ul>
` },

{ id: "staging", title: "SUP tool", html: `
<p>Tick risk factors: the tool advises on prophylaxis.</p>
<div class="calc" data-calc="supcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Assess risk on ICU admission.${r(1)}</li><li>PPI or H2RA if indicated.${r(1)}</li><li>Feed enterally early.</li><li>Stop when risk resolves/at transfer.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("famotidine")}; pantoprazole (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cirrhosis: SUP recommended.</li><li>Burns/TBI: neurocritical care consideration.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ventilated, fed, no shock/coagulopathy", "Individualise; many units give SUP"],["Patient transferred on IV PPI", "Stop unless other indication"],["C. difficile on PPI", "Stop PPI if possible"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumonia, C. difficile, interactions.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Medication reconciliation at ICU and hospital discharge.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ICU admission", [F.s("Assess bleeding risk"), F.a, F.d("Coagulopathy/shock/liver disease?"), F.b([["Yes", F.e("PPI or H2RA")], ["No", F.e("No SUP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["SUP for all ICU patients", "Harms", "Risk-based"],["Continuing at discharge", "Polypharmacy", "Stop at transfer"],["Ignoring enteral feeding", "Lost protection", "Feed early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Strongest risk factors?", "Coagulopathy, shock.")}
${qa("Intern/MO", "PPI or H2RA?", "Either (SCCM 2024).")}
${qa("Specialist", "When to stop?", "When risk resolves, before ICU transfer.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SCCM/ASHP. Guideline for prevention of stress-related GI bleeding (2024) (via search summary). <a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/sccm-ashp-guideline-prevention-of-ugib" target="_blank" rel="noopener">SCCM</a></li>
<li id="ref-2">HelixTalk 185. The new 2024 stress ulcer prophylaxis guidelines (via search summary). <a href="https://www.rosalindfranklin.edu/academics/college-of-pharmacy/helixtalk/helixtalk-185-they-are-late-but-don-t-stress-the-new-2024-stress-ulcer-prophylaxis-guidelines" target="_blank" rel="noopener">RFU</a></li>
<li id="ref-3">UAB. Stress ulcer prophylaxis guidelines 2025 (via search summary). <a href="https://www.uab.edu/medicine/surgery/images/Trauma_and_Acute_Care_Surgery/Protocols/Stress_Ulcer_Prophylaxis_Guidelines.2025_Update_5-19-25.pdf" target="_blank" rel="noopener">UAB</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, PPI=H2RA, stop at transfer, trials named", "<span class='warn'>Search summary</span>", "SCCM/ASHP 2024"],["REVISE outcomes, harms, incidence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "supcalc"]], "qc")}
` }
]
});
