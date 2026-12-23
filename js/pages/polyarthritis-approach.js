/* Polyarthritis (multiple joint pain): approach — NEW (batch N-241, 22 Dec 2026). Related: ra-adult, sle-adult, psoriatic-arthritis, spondyloarthritis-adult, chikungunya, reactive-arthritis, autoantibody-testing, oa-adult, polymyalgia-rheumatica, gout-adult. Sources: monoarthritis search did not return polyarthritis guidance — content recalled from EULAR 2016 early arthritis recommendations (refer within 6 weeks of symptom onset), EULAR 2022 RA management (methotrexate first-line, treat-to-target), ACR/EULAR 2010 RA classification, chikungunya (WHO/ICMR) and standard rheumatology texts, marked. Calculator: polyarthcalc. */
registerPage({
id: "polyarthritis-approach",
title: "Polyarthritis (multiple joint pain): approach",
subtitle: "First decide whether the pain is inflammatory or not. Inflammatory: morning stiffness over 30–60 minutes, swelling, warmth, better with activity, raised CRP. Non-inflammatory: OA (worse with use, bony swelling), fibromyalgia, hypermobility. Acute (under 6 weeks) inflammatory polyarthritis: Viral: chikungunya (fever, rash, severe arthralgia; common in South Asia; can persist), dengue, parvovirus B19 (adults, symmetric small joints), hepatitis B or C, rubella, HIV; Reactive arthritis; Rheumatic fever (migratory, large joints, children and young adults); Gonococcal (migratory with tenosynovitis); Serum sickness; Early RA, SLE, or polyarticular gout; Chronic (over 6 weeks): RA: symmetric small joints of hands and feet, MCPs and PIPs, RF and anti-CCP. Refer early (within 6 weeks of symptom onset is ideal) for DMARDs: the window of opportunity; Psoriatic arthritis (DIPs, dactylitis, nails); Spondyloarthritis (axial plus asymmetric large joints, enthesitis); SLE (ANA; non-erosive, with rash, ulcers, cytopenias); Polymyalgia rheumatica (age over 50, shoulder and hip girdle, high ESR); Crystal arthritis, sarcoidosis, haemochromatosis (2nd and 3rd MCPs); Investigations: FBC, ESR or CRP, U&E, LFT, urate, RF, anti-CCP, ANA (only if features suggest CTD), viral serology (chikungunya, parvovirus, HBV, HCV), X-ray of hands and feet, ultrasound for synovitis. Management: NSAIDs for symptoms; avoid steroids before a rheumatology assessment where possible (may mask lymphoma or confuse the diagnosis), but use a short course if severe; Methotrexate as first-line DMARD for RA, with folic acid and monitoring. Hydroxychloroquine, sulfasalazine; Treat-to-target; Chikungunya: rest, paracetamol, NSAIDs after dengue is excluded; methotrexate for chronic arthritis;",
age: "Adults", specs: ["rheum","medicine"],
keywords: ["polyarthritis","multiple joint pain","inflammatory vs mechanical joint pain","early inflammatory arthritis referral","rheumatoid arthritis RF anti-CCP","viral arthritis chikungunya","parvovirus arthritis","psoriatic arthritis DIP dactylitis","SLE arthritis","reactive arthritis","methotrexate first-line","window of opportunity"],
related: ["ra-adult","sle-adult","psoriatic-arthritis","spondyloarthritis-adult","chikungunya","reactive-arthritis","autoantibody-testing","oa-adult","polymyalgia-rheumatica","gout-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Inflammatory (morning stiffness &gt; 30 min, swelling, raised CRP) or mechanical? Under 6 weeks — think viral (chikungunya, parvovirus, hepatitis), reactive, rheumatic fever; over 6 weeks — RA (RF, anti-CCP), psoriatic, SpA, SLE, PMR; refer suspected RA early for methotrexate.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Inflammatory?</h4><p>Stiffness &gt; 30 min.</p></div>
<div><h4>&lt; 6 weeks</h4><p>Viral, reactive.</p></div>
<div><h4>&gt; 6 weeks</h4><p>RA, PsA, SLE.</p></div>
<div><h4>Tests</h4><p>RF, anti-CCP.</p></div>
<div><h4>Refer</h4><p>Early.</p></div>
<div><h4>DMARD</h4><p>Methotrexate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chikungunya outbreaks have occurred in southern Bhutan; RF is widely available but anti-CCP and ANA mainly at JDWNRH; rheumatology input is limited — internal medicine at JDWNRH manages DMARDs; methotrexate and hydroxychloroquine are on the essential list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Early recognition of inflammatory arthritis prevents erosions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Synovitis from immune, infective or crystal processes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid bridging before rheumatology review.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Joint pattern, stiffness, extra-articular features (rash, nails, eyes, ulcers).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral, RA, PsA, SpA, SLE, PMR, gout, OA, fibromyalgia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP/ESR, RF, anti-CCP, ANA if CTD features.</li><li>Viral serology, X-rays, ultrasound.</li></ul>
` },

{ id: "staging", title: "Polyarthritis tool", html: `
<p>Tick features: the tool suggests pattern and tests.</p>
<div class="calc" data-calc="polyarthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early DMARD for RA.${r(1,2)}</li><li>Supportive for viral arthritis.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methotrexate")}; ${dr("folic_acid")}; ${dr("hydroxychloroquine")}; ${dr("sulfasalazine")}; ${dr("ibuprofen")}; ${dr("paracetamol")}; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: methotrexate contraindicated.</li><li>Older: PMR, CPPD, late-onset RA.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, rash, severe arthralgia, outbreak", "Chikungunya — supportive, exclude dengue"],["Symmetric MCP swelling 3 months, anti-CCP +", "RA — refer, methotrexate"],["Shoulder/hip girdle pain, age 70, ESR 80", "PMR — check GCA symptoms"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Erosions, disability, cardiovascular risk, drug toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Treat-to-target reviews; methotrexate blood monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Multiple painful joints", [F.s("Inflammatory features?"), F.a, F.d("Duration > 6 weeks?"), F.b([["Yes", F.e("RA/PsA/SLE work-up, refer")], ["No", F.e("Viral/reactive; review at 6 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying RA referral", "Erosions", "Refer early"],["ANA in everyone", "False positives", "Test if CTD features"],["NSAIDs before excluding dengue", "Bleeding", "Paracetamol first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inflammatory clue?", "Morning stiffness &gt; 30–60 min.")}
${qa("Intern/MO", "Most specific RA test?", "Anti-CCP.")}
${qa("Specialist", "First-line DMARD?", "Methotrexate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EULAR 2016 recommendations for early arthritis (recalled, not searched this batch). <a href="https://ard.bmj.com/content/76/6/948" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-2">EULAR 2022 RA management recommendations (recalled). <a href="https://ard.bmj.com/content/82/1/3" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-3">WHO. Chikungunya fact sheet (recalled). <a href="https://www.who.int/news-room/fact-sheets/detail/chikungunya" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns, referral, DMARDs, viral arthritis", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "polyarthcalc"]], "qc")}
` }
]
});
