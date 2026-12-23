/* Osteochondritis dissecans (OCD of the knee, elbow and ankle) — NEW (batch N-263, 22 Dec 2026). Related: knee-pain-adult, osgood-schlatter, knee-ligament-injuries, meniscal-tear, leg-pain-child, limping-child, osteonecrosis, elbow-injuries, ankle-fractures, patellofemoral-pain. Sources: no search run for this topic this batch — content recalled from AAOS Clinical Practice Guideline on osteochondritis dissecans (2010/2023 update), ROCK (Research in OsteoChondritis of the Knee) group classifications, and paediatric sports medicine reviews, marked. Calculator: ocdcalc. */
registerPage({
id: "osteochondritis-dissecans",
title: "Osteochondritis dissecans (OCD of the knee, elbow and ankle)",
subtitle: "A focal lesion of subchondral bone with risk of separation of the overlying cartilage fragment (\"joint mouse\"). Mainly active adolescents aged 10–20, boys more than girls. Linked to repetitive microtrauma and impaired blood supply. Sites: Knee: lateral part of the medial femoral condyle, the classic site (about 70%); Elbow: capitellum in young throwers and gymnasts (differs from Panner disease in under-10s, which is benign); Ankle: talar dome (often after an ankle sprain); Features: vague activity-related joint pain, swelling, stiffness. Mechanical symptoms (locking, catching, giving way) suggest an unstable or loose fragment. Wilson test (pain with internal tibial rotation during knee extension, relieved by external rotation) has poor sensitivity. Imaging: X-ray including a tunnel (notch) view of the knee: subchondral lucency, fragment; MRI: stability (fluid behind the fragment, cysts, cartilage breach) and size. Contralateral knee X-ray (bilateral in up to 25%); Stable versus unstable is the key distinction. Juvenile OCD (open growth plates), stable lesion: good prognosis with conservative care. Activity modification for 3–6 months (stop running and jumping sports; crutches or brace if painful), then gradual return; repeat imaging at 3–6 months. About 50–75% heal; Surgery (orthopaedics): unstable or detached fragments, mechanical symptoms, adult OCD (closed growth plates), or failure of 3–6 months of conservative treatment. Options are drilling, fixation, or removal with cartilage restoration (microfracture, osteochondral graft, ACI); Long-term risk: early osteoarthritis, especially with large or unstable lesions and adult onset.",
age: "Adolescents and young adults", specs: ["ortho","paeds"],
keywords: ["osteochondritis dissecans","OCD knee medial femoral condyle","capitellum OCD thrower","talar dome osteochondral lesion","joint mouse loose body","juvenile osteochondritis dissecans","stable unstable OCD MRI","tunnel view knee X-ray","Wilson test","Panner disease","drilling fixation OCD","adolescent knee pain locking"],
related: ["knee-pain-adult","osgood-schlatter","knee-ligament-injuries","meniscal-tear","leg-pain-child","limping-child","osteonecrosis","elbow-injuries","ankle-fractures","patellofemoral-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adolescent athlete with activity knee (or elbow/ankle) pain ± locking → X-ray with tunnel view, then MRI to judge stability; stable juvenile lesions (open physes) heal with 3–6 months of activity restriction; unstable fragments, loose bodies, adult lesions or failed conservative care need orthopaedic surgery.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>10–20 years.</p></div>
<div><h4>Knee</h4><p>Medial condyle.</p></div>
<div><h4>Elbow</h4><p>Capitellum.</p></div>
<div><h4>Image</h4><p>Tunnel view, MRI.</p></div>
<div><h4>Stable</h4><p>Rest 3–6 months.</p></div>
<div><h4>Unstable</h4><p>Surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Archery, football and basketball are popular youth sports in Bhutan; adolescent knee pain with locking warrants an X-ray (with tunnel view) and orthopaedic review — MRI is available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Early diagnosis lets stable lesions heal without surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive stress, ischaemia of subchondral bone, possible genetic factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration of conservative care; surgical technique.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Activity pain, effusion, locking, quadriceps wasting.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Meniscal tear, Osgood–Schlatter, patellofemoral pain, osteonecrosis, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (AP, lateral, tunnel); MRI for stability.</li></ul>
` },

{ id: "staging", title: "OCD management tool", html: `
<p>Enter age and lesion features: the tool suggests management.</p>
<div class="calc" data-calc="ocdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative for stable juvenile; surgery otherwise.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")} for pain (short-term).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children &lt; 10 with capitellar changes: Panner disease — benign.</li><li>Bilateral lesions: image both knees.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["13-year-old, knee pain, stable lesion on MRI", "Stop sport 3–6 months, review imaging"],["16-year-old, locking, loose body", "Orthopaedic surgery"],["Pitcher with lateral elbow pain", "Capitellar OCD — stop throwing, MRI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fragment detachment, loose bodies, early osteoarthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging every 3–6 months until healed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected OCD", [F.s("X-ray + MRI"), F.a, F.d("Stable and physes open?"), F.b([["Yes", F.e("Activity restriction 3–6 months")], ["No", F.e("Orthopaedic surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No tunnel view", "Lesion missed", "Request notch view"],["Returning to sport early", "Fragment separation", "Wait for healing"],["Ignoring locking", "Loose body damage", "Urgent ortho"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic site?", "Lateral medial femoral condyle.")}
${qa("Intern/MO", "Key MRI question?", "Stable or unstable.")}
${qa("Specialist", "Better prognosis?", "Juvenile (open physes) stable lesions.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAOS. Diagnosis and treatment of osteochondritis dissecans (recalled, not searched). <a href="https://www.aaos.org/quality/quality-programs/" target="_blank" rel="noopener">AAOS</a></li>
<li id="ref-2">ROCK group OCD classification (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=ROCK+osteochondritis+dissecans" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Osteochondritis dissecans review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK526072/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sites, imaging, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ocdcalc"]], "qc")}
` }
]
});
