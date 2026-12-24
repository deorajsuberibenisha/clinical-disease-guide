/* Hepatitis E — NEW (batch N-289, 22 Dec 2026). Related: hepatitis-adult, acute-liver-failure-adult, jaundice-adult-approach, hepatitis-child, wash-hygiene, outbreak-notifiable, cirrhosis-adult, abnormal-lfts, gbs-adult, acute-fatty-liver-pregnancy. Sources (search summaries): WHO Hepatitis E fact sheet (2025: faecal–oral via contaminated water; no specific antiviral alters acute course; fulminant hepatitis risk); WHO 2014 Waterborne outbreaks of hepatitis E technical report and outbreak toolbox; ECDC disease information (chronic HEV in transplant recipients); NSW Health (serious in third-trimester pregnancy); &gt; 60% of infections in East/South Asia. Genotype detail, incubation, pregnancy mortality figure, extrahepatic features, ribavirin (EASL 2018) and vaccine recalled, marked. Calculator: hevcalc. */
registerPage({
id: "hepatitis-e",
title: "Hepatitis E",
subtitle: "Infection with hepatitis E virus (HEV), mainly faecal–oral through contaminated drinking water. Over 60% of infections occur in East and South Asia (via search summary). Genotypes 1 and 2 cause waterborne epidemics in low-income settings, especially in the monsoon and after floods; genotypes 3 and 4 are zoonotic (undercooked pork, game) in high-income countries (recalled). Course: usually self-limiting acute hepatitis after an incubation of 2–10 weeks (recalled), with jaundice, malaise, anorexia, nausea, right upper quadrant pain, dark urine, and raised ALT. Many infections are asymptomatic. High-risk groups: Pregnant women, especially in the third trimester: acute liver failure, with mortality of up to about 20–25% with genotype 1 in some outbreaks (recalled); also obstetric haemorrhage, preterm birth and fetal loss; People with pre-existing chronic liver disease: acute-on-chronic liver failure; Immunosuppressed people (transplant recipients, HIV, chemotherapy): chronic HEV infection (genotype 3) and reactivation; Extrahepatic features (recalled): Guillain–Barré syndrome, neuralgic amyotrophy, glomerulonephritis, pancreatitis. Diagnosis: anti-HEV IgM (with IgG); HEV RNA by PCR (blood or stool), especially in the immunosuppressed, where antibody tests may be negative. Management: No specific antiviral changes the course of acute hepatitis E (WHO). Treatment is supportive: rest, fluids, nutrition, and avoiding alcohol and hepatotoxic drugs (paracetamol in reduced doses only); Admit pregnant women with hepatitis E, anyone with an INR over 1.5, encephalopathy or persistent vomiting, and patients with chronic liver disease. Refer for liver failure care; Chronic HEV (immunosuppressed): reduce immunosuppression; ribavirin for about 3 months (EASL 2018, recalled); Prevention: safe water (boiling, chlorination), sanitation, hand hygiene, and cooking pork thoroughly. The HEV vaccine (Hecolin) is licensed in China; WHO suggests its use in outbreaks, including for pregnant women at risk (recalled); Outbreak response: case definition, water source investigation, WASH interventions (WHO 2014 manual);",
age: "All ages (pregnant women and people with liver disease at highest risk)", specs: ["gi","id","obg","ph"],
keywords: ["hepatitis E","HEV waterborne outbreak","hepatitis E pregnancy acute liver failure","genotype 1 South Asia monsoon","anti-HEV IgM HEV RNA PCR","chronic hepatitis E transplant ribavirin","acute-on-chronic liver failure HEV","Guillain-Barre hepatitis E","safe water sanitation prevention","hepatitis E vaccine Hecolin","jaundice outbreak investigation","no specific antiviral acute hepatitis E"],
related: ["hepatitis-adult","acute-liver-failure-adult","jaundice-adult-approach","hepatitis-child","wash-hygiene","outbreak-notifiable","cirrhosis-adult","abnormal-lfts","gbs-adult","acute-fatty-liver-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hepatitis E spreads through contaminated water — expect monsoon and post-flood outbreaks in South Asia; it is usually self-limiting, but dangerous in third-trimester pregnancy (acute liver failure), chronic liver disease and immunosuppression (chronic infection); diagnose with anti-HEV IgM or HEV RNA, give supportive care (no antiviral for acute disease), admit high-risk patients, use ribavirin for chronic HEV, and prevent with safe water and sanitation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Spread</h4><p>Water.</p></div>
<div><h4>Danger</h4><p>Pregnancy.</p></div>
<div><h4>Test</h4><p>IgM / RNA.</p></div>
<div><h4>Acute Rx</h4><p>Supportive.</p></div>
<div><h4>Chronic</h4><p>Ribavirin.</p></div>
<div><h4>Prevent</h4><p>Safe water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hepatitis E is a recognised cause of acute jaundice in Bhutan and South Asia, particularly during the monsoon — notify clusters of jaundice to the district health office and Royal Centre for Disease Control, test the water source, and admit pregnant women with jaundice to a hospital with obstetric and ICU capability ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading cause of acute viral hepatitis in South Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Enteric transmission → hepatocyte replication → immune-mediated injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vaccine use; pregnancy mortality estimates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jaundice, malaise, nausea, RUQ pain, dark urine.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hepatitis A/B, leptospirosis, malaria, drug-induced liver injury, AFLP/HELLP.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFT, INR, anti-HEV IgM, HEV RNA, hepatitis A/B serology, glucose.</li></ul>
` },

{ id: "staging", title: "HEV risk and admission tool", html: `
<p>Enter labs and risks: the tool advises admission and follow-up.</p>
<div class="calc" data-calc="hevcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; high-risk admission; ribavirin for chronic.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} (reduced dose); ribavirin (chronic HEV, specialist); avoid hepatotoxins.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: admit, monitor for liver failure, obstetric care.</li><li>Transplant: PCR, reduce immunosuppression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["32 weeks pregnant, jaundice, INR 1.8", "Admit HDU, liver failure care, obstetrics"],["Village cluster of jaundice after floods", "Notify, water testing, WASH"],["Kidney transplant, ALT raised 4 months", "HEV RNA; reduce immunosuppression; ribavirin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute liver failure, ACLF, chronic hepatitis, neurological syndromes.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFTs until normal; HEV RNA clearance in chronic cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute jaundice", [F.s("LFT, INR, viral serology"), F.a, F.d("HEV + high risk?"), F.b([["Yes", F.e("Admit; liver failure monitoring")], ["No", F.e("Outpatient supportive care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sending pregnant woman home", "Liver failure", "Admit"],["Relying on serology in immunosuppressed", "Missed chronic HEV", "PCR"],["Ignoring clusters", "Outbreak spreads", "Notify"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Transmission?", "Faecal–oral, contaminated water.")}
${qa("Intern/MO", "Highest-risk group?", "Third-trimester pregnant women.")}
${qa("Specialist", "Treatment of chronic HEV?", "Reduce immunosuppression; ribavirin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Hepatitis E fact sheet (via search summary). <a href="https://www.who.int/news-room/fact-sheets/detail/hepatitis-e" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Waterborne outbreaks of hepatitis E (2014) (via search summary). <a href="https://www.who.int/publications/i/item/9789241507608" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">EASL. Clinical practice guidelines on hepatitis E (2018) (recalled). <a href="https://easl.eu/" target="_blank" rel="noopener">EASL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Transmission, treatment, risk groups", "<span class='warn'>Search summary</span>", "WHO, ECDC"],["Genotypes, mortality, ribavirin, vaccine", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hevcalc"]], "qc")}
` }
]
});
