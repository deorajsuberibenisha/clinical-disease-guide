/* Approach to easy bruising, petechiae and excessive bleeding — NEW (batch N-119, 16 Dec 2026).
   Related: itp, haemophilia-vwd, leukaemia-lymphoma, dic-adult, scurvy-pellagra, child-abuse, vitamin-k-deficiency-bleeding, rash-approach.
   Sources read: Merck Manual Professional, Excessive bleeding (Sept 2025): presentations (epistaxis, menorrhagia, prolonged bleeding after cuts/
   brushing, petechiae, purpura, ecchymoses, telangiectasia); easy bruising with no other signs and normal tests often benign; mechanisms —
   platelet number/function (aspirin, P2Y12, NSAIDs), coagulation (warfarin, DOACs, heparin, liver disease, vitamin K, DIC, haemophilia A/B),
   vessels (scurvy, IgA vasculitis, amyloid, Ehlers–Danlos, HHT); history of all sites; red flags — hypovolaemia, pregnancy/recent delivery,
   sepsis; superficial (skin/mucosa) = platelet/vessel; deep (joints, muscle) = coagulation; family history; DIC in pregnancy/shock/sepsis; HUS
   with bloody diarrhoea; IgA vasculitis in children (palpable purpura extensor surfaces); initial tests CBC with platelets, smear, PT/INR, aPTT.
   Marked: ISTH bleeding score idea, child-protection thresholds (expert), local availability. */
registerPage({
id: "easy-bruising-approach",
title: "Approach to easy bruising, petechiae and bleeding",
subtitle: "Bruising easily is common and often benign, but petechiae, bleeding gums, heavy periods or bleeding into joints point to a platelet, clotting or vessel problem. The site of bleeding and three blood tests — platelet count with smear, PT and aPTT — sort most cases. In children, always think about non-accidental injury too.",
age: "All ages", specs: ["medicine", "paeds", "emerg"],
keywords: ["easy bruising", "bruising", "petechiae", "purpura", "ecchymosis", "bleeding disorder", "bleeding tendency", "heavy periods bleeding disorder", "von Willebrand", "low platelets", "prolonged PT", "prolonged aPTT"],
related: ["itp", "haemophilia-vwd", "leukaemia-lymphoma", "dic-adult", "scurvy-pellagra", "child-abuse", "vitamin-k-deficiency-bleeding", "rash-approach"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Easy bruising alone with normal tests is often benign (Merck).${r(1)} <b>Superficial</b> bleeding (skin, mucosa, petechiae) suggests a platelet or vessel defect; <b>deep</b> bleeding (joints, muscles, retroperitoneum) suggests a coagulation defect (Merck).${r(1)} First tests: <b>CBC with platelets, peripheral smear, PT/INR and aPTT</b> (Merck).${r(1)} Red flags: shock, pregnancy or recent delivery, sepsis (DIC) (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Skin/mucosa</h4><p>Platelets, vessels.</p></div>
<div><h4>Joints/muscle</h4><p>Clotting factors.</p></div>
<div><h4>Tests</h4><p>CBC, smear, PT, aPTT.</p></div>
<div><h4>Drugs</h4><p>Aspirin, NSAID, anticoagulant.</p></div>
<div><h4>Red flag</h4><p>Shock, sepsis, pregnancy.</p></div>
<div><h4>Child</h4><p>Think abuse too.</p></div>
</div>
${box("bt", "Bhutan note", `<p>PT/INR and aPTT are available at referral and many district hospitals; factor assays and von Willebrand testing at JDWNRH only ${LB.loc()}. Traditional medicines and supplements may affect bleeding — ask about them ${LB.loc()}. Haemophilia care is coordinated at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Mechanism", "Examples (Merck)"], [
["Low platelets", "ITP, leukaemia, aplastic anaemia, liver disease/hypersplenism, DIC, TTP/HUS, sepsis, HIV, drugs (heparin, quinine, sulfonamides)"],
["Platelet dysfunction", "Aspirin, clopidogrel, NSAIDs, von Willebrand disease, uraemia"],
["Coagulation", "Warfarin, DOACs, heparin, liver disease, vitamin K deficiency, DIC, haemophilia A/B"],
["Vessels", "Scurvy, IgA vasculitis, amyloid, Ehlers–Danlos, HHT, senile purpura"]])}
` },

{ id: "patho", title: "How haemostasis fails", html: `<p>Primary haemostasis (vessel + platelets + von Willebrand factor) stops bleeding from small vessels — defects give petechiae and mucosal bleeding; secondary haemostasis (coagulation cascade) stabilises the clot — defects give delayed, deep bleeding (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Testing isolated easy bruising", "Test everyone", "Test if bleeding score positive", "CBC, PT, aPTT at least once (Merck) " + LB.exp()],
["Normal screen with strong history", "Stop", "Test VWD/platelet function", "Refer — VWD can have normal screen " + LB.exp()]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Sites: nose, gums, periods, after cuts/dental work/surgery/childbirth, blood in urine/stool, joints, muscles (Merck).</li>
<li>Drugs: aspirin, clopidogrel, NSAIDs, warfarin, DOACs, heparin, herbs (Merck; herbs expert).</li>
<li>Family history; liver disease, alcohol, kidney disease (Merck).</li>
<li>Examine: petechiae, purpura, bruises (pattern, age), telangiectasia, joints, spleen, liver signs, lymph nodes (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Patterns", html: `
${tbl(["Pattern", "Think of (Merck)"], [
["Petechiae, gum bleeding, isolated low platelets, well child", "ITP"],
["Petechiae + anaemia + blasts or pancytopenia", "Leukaemia, aplastic anaemia"],
["Palpable purpura on legs/buttocks, child, abdominal pain", "IgA vasculitis"],
["Haemarthrosis in a boy", "Haemophilia"],
["Bleeding + shock, sepsis or post-partum", "DIC"],
["Bloody diarrhoea + low platelets + renal failure", "HUS"],
["Perifollicular haemorrhage, gum swelling", "Scurvy"],
["Bruises of different ages in unusual sites, infant", "Non-accidental injury " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Result", "Interpretation"], [
["Low platelets, normal PT/aPTT", "ITP, marrow failure, hypersplenism (Merck) — smear"],
["Normal platelets, PT ↑ only", "Warfarin, vitamin K deficiency, early liver disease, factor VII " + LB.exp()],
["aPTT ↑ only", "Heparin, haemophilia A/B, VWD (sometimes) " + LB.exp()],
["PT and aPTT ↑, low platelets, fibrinogen ↓, D-dimer ↑", "DIC " + LB.exp()],
["All normal, strong history", "VWD, platelet function defect, vessel disorder " + LB.exp()]])}` },

{ id: "staging", title: "Bleeding screen interpreter", html: `
<p>Enter platelet count, PT/INR and aPTT and tick the features: the tool interprets the pattern and next steps (Merck; patterns expert).</p>
<div class="calc" data-calc="bruisework"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop or reverse causative drugs; treat the cause (Merck).</li>
<li>Life-threatening bleeding: resuscitate, transfuse; platelets, FFP/cryoprecipitate as indicated ${LB.exp()}.</li>
<li>Warfarin bleeding: ${dr("vitamin_k")} IV ± prothrombin complex ${LB.exp()}.</li>
<li>Heavy periods with bleeding disorder: ${dr("tranexamic_acid")} during menses ${LB.exp()}.</li>
<li>Avoid IM injections and NSAIDs/aspirin ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("vitamin_k"), "Warfarin reversal, vitamin K deficiency", LB.exp()],
[dr("tranexamic_acid"), "Mucosal bleeding, menorrhagia, dental", LB.exp()],
["Desmopressin", "Mild VWD/haemophilia A (specialist)", LB.exp()],
["Avoid", "Aspirin, NSAIDs, IM injections", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Any bruise in a non-mobile infant needs safeguarding assessment " + LB.exp() + "; vitamin K deficiency bleeding"],
["Children", "ITP, IgA vasculitis, leukaemia (Merck)"],
["Pregnancy/postpartum", "DIC, HELLP (Merck red flag)"],
["Older adults", "Senile purpura, drugs (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teenage girl with heavy periods since menarche", "Test for VWD; iron studies"],
["Well child with petechiae, platelets 15", "ITP likely — smear to exclude leukaemia"],
["4-month-old with facial bruises", "Safeguarding pathway, skeletal survey"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Intracranial haemorrhage", "Merck (neurological signs)"],
["Iron-deficiency anaemia from menorrhagia", LB.exp()],
["Haemophilic arthropathy", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Isolated easy bruising with normal tests: reassure, review if new symptoms ${LB.exp()}. Abnormal screen or strong history: haematology referral ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Easy bruising / bleeding", [F.s("History of sites, drugs, family"), F.a, F.s("CBC + smear, PT, aPTT"), F.a, F.b([["Abnormal", F.e("Pattern → cause, haematology")], ["Normal", F.e("Benign or VWD/platelet function")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Skipping the smear", "Missed leukaemia, TTP", "Always look (Merck)"],
["Normal screen = no disorder", "VWD missed", "Refer if strong history"],
["Not asking about aspirin/herbs", "Cause missed", "Full drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Superficial vs deep bleeding?", "Platelet/vessel vs coagulation (Merck).")}
${qa("Intern/MO", "Initial bleeding screen?", "CBC with platelets, smear, PT/INR, aPTT (Merck).")}
${qa("Specialist", "Bleeding with shock after delivery?", "DIC (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Excessive bleeding (Sept 2025). <a href="https://www.merckmanuals.com/professional/hematology/hemostasis/excessive-bleeding" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck excessive bleeding", "<span class='pass'>Read directly</span>", "Causes, evaluation"],
["Calculator", "<span class='pass'>Tested</span>", "bruisework"]], "qc")}` }
]
});
