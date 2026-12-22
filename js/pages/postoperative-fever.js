/* Postoperative fever — NEW (batch N-142, 22 Dec 2026). Related: surgical-site-infection, perioperative-care, hospital-acquired-pneumonia, uti-adult, vte-adult, central-line-infection, clostridioides-difficile, sepsis-adult. Sources (search summaries): Mavros MN et al. Atelectasis as a cause of postoperative fever: where is the clinical evidence? Chest 2011 (systematic review — no association); Crompton JG et al. JAMA Surg 2019 (PubMed 30840058); StatPearls Postoperative fever (NBK482299: days 0–2 inflammation; days 3–5 UTI/pneumonia; days 5–7 SSI/abscess; drug fever, line infection, DVT/PE any time; infection more likely with time). Marked: "5 Ws" teaching mnemonic, thresholds. Calculator: postopfever. */
registerPage({
id: "postoperative-fever",
title: "Postoperative fever",
subtitle: "Fever in the first 48 hours is usually inflammation from surgery and needs only examination; later fever is more often infection — wound, urine, chest, line, leak or abscess — or venous thromboembolism. Atelectasis is not a proven cause.",
age: "Adults", specs: ["surg","medicine"],
keywords: ["postoperative fever","post-op fever","fever after surgery","wound infection fever","anastomotic leak","5 Ws"],
related:["surgical-site-infection","perioperative-care","hospital-acquired-pneumonia","uti-adult","vte-adult","central-line-infection","sepsis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Early (0–2 days) fever is common and usually benign; infection becomes more likely as time passes.${r(1)} There is no clinical evidence that atelectasis causes early fever.${r(2)}</p>
<div class="glance">
<div><h4>Day 0–2</h4><p>Inflammation.</p></div>
<div><h4>Day 3–5</h4><p>Urine, chest.</p></div>
<div><h4>Day 5–7</h4><p>Wound, abscess, leak.</p></div>
<div><h4>Any time</h4><p>Line, drug, VTE.</p></div>
<div><h4>Examine</h4><p>Before tests.</p></div>
<div><h4>Atelectasis</h4><p>Not proven.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan also consider malaria in returning residents of endemic southern districts, and transfusion reactions after blood products ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes by timing", html: `
${tbl(["Timing", "Causes"], [["Intra-op/hours", "Malignant hyperthermia, transfusion reaction, pre-existing infection"],["Day 0–2", "Surgical inflammation (cytokines), early pneumonia/aspiration"],["Day 3–5", "UTI (catheter), pneumonia, line infection"],["Day 5–7+", "Surgical site infection, anastomotic leak, abscess"],["Any time", "DVT/PE, drug fever, C. difficile, alcohol withdrawal, thyroid storm"]])}
<p>Timing pattern per StatPearls.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Tissue injury releases IL-6 and other pyrogens; magnitude correlates with surgical trauma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The "5 Ws" (wind, water, wound, walking, wonder drugs) is a teaching aid; its "wind = atelectasis" element lacks evidence.${r(2)}</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Vital signs, sepsis screen.</li><li>Wound (erythema, discharge), chest, urine catheter, lines, calves, abdomen (peritonism — leak).</li><li>Drug chart (antibiotics, heparin), transfusions.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Day 5 after bowel anastomosis, tachycardia, abdominal pain", "Anastomotic leak"],["Red, tender wound with discharge", "SSI"],["Cough, crackles, hypoxia", "Pneumonia"],["Swollen calf, tachycardia, hypoxia", "DVT/PE"],["Phlebitis at cannula site", "Line infection"],["Diarrhoea after antibiotics", "C. difficile"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Day 0–2 with normal exam: no routine tests ${LB.exp()}.</li><li>Later or abnormal exam: FBC, CRP, cultures (blood, urine, wound), CXR as indicated.</li><li>CT abdomen for suspected leak/abscess; Doppler/CTPA for VTE.</li></ul>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Enter day and findings: the tool lists likely causes and tests (StatPearls timing; thresholds expert).</p>
<div class="calc" data-calc="postopfever"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause; drain collections; remove infected lines/catheters.</li><li>Do not give antibiotics for isolated early fever with a normal examination ${LB.exp()}.</li><li>Sepsis: cultures and antibiotics within 1 hour (see sepsis-adult).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")} for comfort; empirical antibiotics per source (e.g. ${dr("cefazolin")} for wound cellulitis; see surgical-site-infection).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/immunosuppressed: infection may present without fever.</li><li>After transfusion: haemolytic or febrile non-haemolytic reaction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 1 after hernia repair, 38.2 °C, well, normal exam", "Observe; no antibiotics"],["Day 6 after colectomy, HR 120, abdominal pain", "CT for leak — urgent surgical review"],["Day 4, catheter in, cloudy urine", "Urine culture; remove catheter"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, missed leak/abscess, unnecessary antibiotics and C. difficile.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess daily; repeat cultures if persisting.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever after surgery", [F.s("Vital signs, full exam"), F.a, F.d("Day 0–2 and exam normal?"), F.b([["Yes", F.e("Observe")], ["No", F.e("Cultures, CXR/urine, imaging by source")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming atelectasis", "Missed infection/PE", "Examine and investigate"],["Antibiotics for day-1 fever", "Resistance", "Observe if well"],["Missing leak", "Death", "Low threshold for CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause day 0–2?", "Inflammatory response to surgery.")}
${qa("Intern/MO", "Day 5–7 causes?", "SSI, abscess, anastomotic leak.")}
${qa("Specialist", "Does atelectasis cause fever?", "No clear evidence (Chest 2011 systematic review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Postoperative fever (NBK482299) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482299/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Mavros MN et al. Chest 2011 systematic review; Crompton JG et al. Does atelectasis cause fever after surgery? JAMA Surg 2019 (PubMed 30840058) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30840058/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["StatPearls/Chest/JAMA Surg", "<span class='warn'>Search summary</span>", "Timing, atelectasis"],["Thresholds", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "postopfever"]], "qc")}
` }
]
});
